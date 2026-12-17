import { EventEmitter } from "node:events";
import WebSocket from "ws";
import type * as ElevenLabs from "../../api";
import type { TextToSpeechClient } from "../../api/resources/textToSpeech/client/Client";
import * as core from "../../core";
import * as environments from "../../environments";
import * as serializers from "../../serialization";
import { getWifAuth } from "../wif/auth";

/**
 * A value accepted by {@link TextToSpeechRealtimeOptions.outputFormat}: one of the
 * {@link ElevenLabs.AllowedOutputFormats} values, or any other format the API supports.
 */
// The `string & {}` union member keeps autocomplete for the known formats while
// still accepting formats added to the API after this SDK version.
export type TextToSpeechRealtimeOutputFormat = ElevenLabs.AllowedOutputFormats | (string & {});

export interface TextToSpeechRealtimeOptions {
    /** ID of the voice to use. */
    voiceId: string;
    /** ID of the model to use, e.g. `eleven_flash_v2_5`. The API default is used when omitted. */
    modelId?: string;
    /** ISO 639-1 language code to enforce for the model. Not supported by every model. */
    languageCode?: string;
    /** Format of the audio chunks, e.g. `mp3_44100_128` (the API default) or `pcm_24000`. */
    outputFormat?: TextToSpeechRealtimeOutputFormat;
    /**
     * Seconds without new text before the server closes the connection.
     * Must be an integer between 1 and 180 (the API default is 20).
     */
    inactivityTimeout?: number;
    /** Send the alignment of each audio chunk together with that chunk. */
    syncAlignment?: boolean;
    /**
     * Let the server decide when to generate audio, which lowers latency when
     * whole sentences or phrases are sent. Not suited to token-by-token input.
     */
    autoMode?: boolean;
    /** Text normalization: `"auto"` (the API default), `"on"` or `"off"`. */
    applyTextNormalization?: "auto" | "on" | "off";
    /** Seed for more deterministic output. Must be an integer between 0 and 4294967295. */
    seed?: number;
    /** Parse SSML tags in the text. */
    enableSsmlParsing?: boolean;
    /** Set to `false` to use zero retention mode (enterprise only). */
    enableLogging?: boolean;
    /**
     * A single-use token to authenticate with instead of an API key.
     * Generate one with `client.tokens.singleUse.create("tts_websocket")`.
     */
    token?: string;
    /** Voice settings for the whole connection. Sent once, with the first message. */
    voiceSettings?: ElevenLabs.RealtimeVoiceSettings;
    /** Generation settings, such as `chunkLengthSchedule`. Sent once, with the first message. */
    generationConfig?: ElevenLabs.GenerationConfig;
    /** Pronunciation dictionaries to apply. Sent once, with the first message. */
    pronunciationDictionaryLocators?: ElevenLabs.PronunciationDictionaryLocator[];
    /**
     * Milliseconds to wait for the connection to open before `connect()` rejects.
     * @default 10000
     */
    handshakeTimeoutMs?: number;
}

export enum TextToSpeechRealtimeEvents {
    /** Emitted for every chunk of generated audio. */
    AUDIO = "audio",
    /** Emitted once the server has generated all the audio for the text sent before `end()`. */
    FINAL = "final",
    /** Emitted on an error reported by the server or by the WebSocket. */
    ERROR = "error",
    /** Emitted when the connection closes, for any reason. */
    CLOSE = "close",
}

export interface TextToSpeechRealtimeAudioChunk {
    /** The decoded audio, in the requested output format. */
    audio: Buffer;
    /** When each character of the original text is spoken in this chunk. */
    alignment?: ElevenLabs.Alignment;
    /** The same, for the text after normalization (numbers spelled out, etc.). */
    normalizedAlignment?: ElevenLabs.NormalizedAlignment;
}

/** An error message sent by the server, for example after an invalid message or an inactivity timeout. */
export interface TextToSpeechRealtimeServerError {
    /** The error identifier, e.g. `input_timeout_exceeded`. */
    error: string;
    /** A human-readable description, when the server sends one. */
    message?: string;
    /** The close code the server reports, when it sends one. */
    code?: number;
    /** The message exactly as the server sent it. */
    raw: Record<string, unknown>;
}

export interface TextToSpeechRealtimeCloseEvent {
    code: number;
    reason: string;
}

export interface TextToSpeechRealtimeEventMap {
    [TextToSpeechRealtimeEvents.AUDIO]: TextToSpeechRealtimeAudioChunk;
    [TextToSpeechRealtimeEvents.FINAL]: undefined;
    [TextToSpeechRealtimeEvents.ERROR]: TextToSpeechRealtimeServerError | Error;
    [TextToSpeechRealtimeEvents.CLOSE]: TextToSpeechRealtimeCloseEvent;
}

const SERIALIZER_OPTIONS = { unrecognizedObjectKeys: "strip", omitUndefined: true } as const;
const PARSE_OPTIONS = { unrecognizedObjectKeys: "passthrough", skipValidation: true } as const;
const DEFAULT_HANDSHAKE_TIMEOUT_MS = 10_000;
// Error identifiers that mean the credential was refused.
const AUTH_ERROR_PATTERN = /auth|api_key|unauthori[sz]ed|wif|token/i;

/**
 * A realtime text-to-speech connection: send text as it becomes available,
 * for example token by token from an LLM, and receive audio as it is generated.
 *
 * @remarks
 * **Node.js only**: this class uses the `ws` package.
 *
 * @example
 * ```typescript
 * const connection = await client.textToSpeech.realtime.connect({
 *     voiceId: "JBFqnCBsd6RMkjVDRZzb",
 *     modelId: "eleven_flash_v2_5",
 *     outputFormat: "pcm_24000",
 * });
 *
 * connection.on(TextToSpeechRealtimeEvents.AUDIO, ({ audio }) => speaker.write(audio));
 * connection.on(TextToSpeechRealtimeEvents.FINAL, () => console.log("done"));
 * connection.on(TextToSpeechRealtimeEvents.ERROR, (error) => console.error(error));
 *
 * connection.send("Hello there, ");
 * connection.send("how are you today? ");
 * connection.end();
 * ```
 */
export class TextToSpeechRealtimeConnection {
    private websocket: WebSocket | null = null;
    private readonly eventEmitter = new EventEmitter();
    private ended = false;

    /**
     * @internal
     * @param onAuthRejected - Called when the server refuses the credential inside the
     * connection, so a cached workload identity token can be dropped.
     */
    constructor(private readonly onAuthRejected?: () => void) {}

    /**
     * @internal
     * Used by TextToSpeechRealtime to attach the WebSocket once it is created.
     */
    public setWebSocket(websocket: WebSocket): void {
        this.websocket = websocket;

        websocket.on("message", (raw: WebSocket.Data) => {
            let data: Record<string, unknown>;
            try {
                data = JSON.parse(raw.toString()) as Record<string, unknown>;
            } catch (error) {
                this.emitError(error instanceof Error ? error : new Error(String(error)));
                return;
            }
            this.dispatch(data);
        });

        websocket.on("error", (error: Error) => {
            this.emitError(error);
        });

        websocket.on("close", (code: number, reason: Buffer) => {
            this.ended = true;
            this.eventEmitter.emit(TextToSpeechRealtimeEvents.CLOSE, {
                code,
                reason: reason?.toString() ?? "",
            });
            this.eventEmitter.removeAllListeners();
        });
    }

    private dispatch(data: Record<string, unknown>): void {
        // The server reports a problem with an `error` field (and a human-readable
        // `message`) instead of audio, then closes the connection.
        if (data.error !== undefined && data.error !== null) {
            const error = String(data.error);
            if (AUTH_ERROR_PATTERN.test(error)) {
                this.onAuthRejected?.();
            }
            this.emitError({
                error,
                message: typeof data.message === "string" ? data.message : undefined,
                code: typeof data.code === "number" ? data.code : undefined,
                raw: data,
            });
            return;
        }

        if (typeof data.audio === "string" && data.audio.length > 0) {
            const parsed = serializers.AudioOutput.parse(withCamelCaseAlignment(data), PARSE_OPTIONS);
            const value = parsed.ok ? parsed.value : undefined;
            this.eventEmitter.emit(TextToSpeechRealtimeEvents.AUDIO, {
                audio: Buffer.from(data.audio, "base64"),
                alignment: value?.alignment ?? undefined,
                normalizedAlignment: value?.normalizedAlignment ?? undefined,
            } satisfies TextToSpeechRealtimeAudioChunk);
        }

        if (data.isFinal === true || data.is_final === true) {
            this.eventEmitter.emit(TextToSpeechRealtimeEvents.FINAL, undefined);
        }
    }

    /**
     * Emits ERROR when someone listens for it, and logs otherwise: an "error"
     * event without a listener would throw and crash the process.
     */
    private emitError(error: TextToSpeechRealtimeServerError | Error): void {
        if (this.eventEmitter.listenerCount(TextToSpeechRealtimeEvents.ERROR) > 0) {
            this.eventEmitter.emit(TextToSpeechRealtimeEvents.ERROR, error);
        } else {
            console.error(
                "ElevenLabs realtime text-to-speech error:",
                error instanceof Error ? error : `${error.error}${error.message ? `: ${error.message}` : ""}`,
            );
        }
    }

    /** Attaches a listener for an event. */
    public on<E extends TextToSpeechRealtimeEvents>(
        event: E,
        listener: (data: TextToSpeechRealtimeEventMap[E]) => void,
    ): void {
        this.eventEmitter.on(event, listener);
    }

    /** Removes a listener added with {@link on}. */
    public off<E extends TextToSpeechRealtimeEvents>(
        event: E,
        listener: (data: TextToSpeechRealtimeEventMap[E]) => void,
    ): void {
        this.eventEmitter.off(event, listener);
    }

    /**
     * Sends text to be spoken. Text is buffered by the server and spoken in order.
     *
     * @param text - The text to add. Each piece should end at a word boundary with a
     * trailing space, so the server knows its last word is complete: buffer raw LLM
     * tokens until a space or punctuation mark before sending them.
     * @param options.flush - Generate audio for everything buffered so far, without
     * waiting for more text. Use it at the end of a sentence or turn.
     * @param options.tryTriggerGeneration - Ask the server to start generating early.
     * Usually `generationConfig.chunkLengthSchedule` is the better tool.
     * Empty text is ignored, because an empty text message would end the stream
     * (LLM streams often yield empty tokens); call {@link end} to end it.
     * @throws {Error} If the connection is not open or `end()` was called.
     */
    public send(text: string, options: { flush?: boolean; tryTriggerGeneration?: boolean } = {}): void {
        if (text.length === 0) {
            if (options.flush) {
                this.flush();
            }
            return;
        }
        const message: ElevenLabs.SendText = {
            text,
            flush: options.flush,
            tryTriggerGeneration: options.tryTriggerGeneration,
        };
        this.sendRaw(serializers.SendText.jsonOrThrow(message, SERIALIZER_OPTIONS));
    }

    /**
     * Generates audio for all the text buffered so far, without waiting for more
     * text. The connection stays open for more text.
     */
    public flush(): void {
        this.sendRaw(serializers.SendText.jsonOrThrow({ text: " ", flush: true }, SERIALIZER_OPTIONS));
    }

    /**
     * Tells the server no more text is coming. It generates audio for what is left,
     * emits FINAL and then closes the connection. Does nothing if the connection
     * has already ended or closed.
     */
    public end(): void {
        if (this.ended || !this.websocket || this.websocket.readyState >= WebSocket.CLOSING) {
            this.ended = true;
            return;
        }
        this.sendRaw(serializers.CloseConnection.jsonOrThrow({ text: "" }, SERIALIZER_OPTIONS));
        this.ended = true;
    }

    /**
     * Closes the connection right away. Audio that has not arrived yet is lost;
     * call {@link end} instead to wait for it.
     */
    public close(): void {
        this.ended = true;
        this.websocket?.close();
    }

    private sendRaw(message: unknown): void {
        if (this.ended) {
            throw new Error("The connection was ended; open a new one to send more text");
        }
        if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
            throw new Error("WebSocket is not connected");
        }
        this.websocket.send(JSON.stringify(message));
    }
}

/**
 * The API documentation shows snake_case alignment keys while the API definition
 * uses camelCase; accept both so the alignment is never silently dropped.
 */
function withCamelCaseAlignment(data: Record<string, unknown>): Record<string, unknown> {
    const convert = (value: unknown): unknown => {
        if (value === null || typeof value !== "object") {
            return value;
        }
        const alignment = value as Record<string, unknown>;
        return {
            chars: alignment.chars,
            charStartTimesMs: alignment.charStartTimesMs ?? alignment.char_start_times_ms,
            charDurationsMs: alignment.charDurationsMs ?? alignment.char_durations_ms,
        };
    };
    return {
        audio: data.audio,
        alignment: convert(data.alignment),
        normalizedAlignment: convert(data.normalizedAlignment ?? data.normalized_alignment),
    };
}

/**
 * Realtime text-to-speech over the `stream-input` WebSocket.
 *
 * @remarks
 * **Node.js only**: this class uses the `ws` package. It will not work in
 * browsers, Deno, or Cloudflare Workers.
 */
export class TextToSpeechRealtime {
    constructor(private readonly options: TextToSpeechClient.Options = {}) {}

    /**
     * Opens a realtime text-to-speech connection.
     *
     * Resolves once the connection is open and the voice settings have been sent,
     * so text can be sent straight away. Rejects if the connection cannot be opened.
     *
     * @example
     * ```typescript
     * const connection = await client.textToSpeech.realtime.connect({
     *     voiceId: "JBFqnCBsd6RMkjVDRZzb",
     *     modelId: "eleven_flash_v2_5",
     *     outputFormat: "pcm_24000",
     *     syncAlignment: true,
     * });
     * ```
     */
    public async connect(options: TextToSpeechRealtimeOptions): Promise<TextToSpeechRealtimeConnection> {
        if (!options.voiceId) {
            throw new Error("voiceId is required");
        }
        const uri = await this.buildWebSocketUri(options);
        const headers = await this.authHeaders(options, uri);

        // The workload identity token is cached; drop it if the server refuses it,
        // so the next connection fetches a fresh one instead of failing again.
        const wif = options.token === undefined ? getWifAuth(this.options) : undefined;
        const onAuthRejected =
            wif !== undefined && headers.Authorization !== undefined
                ? () => wif.manager.invalidate(headers.Authorization.slice("Bearer ".length))
                : undefined;

        return this.open(options, headers, uri, onAuthRejected);
    }

    private async authHeaders(options: TextToSpeechRealtimeOptions, uri: string): Promise<Record<string, string>> {
        // A single-use token authenticates the connection on its own, so no API key is sent with it.
        if (options.token !== undefined) {
            return {};
        }
        const wif = getWifAuth(this.options);
        if (wif !== undefined) {
            return wif.headers(uri);
        }
        const apiKey = await core.Supplier.get(this.options.apiKey);
        if (!apiKey) {
            throw new Error("API key is required");
        }
        return { "xi-api-key": apiKey };
    }

    private async buildWebSocketUri(options: TextToSpeechRealtimeOptions): Promise<string> {
        const baseUrl =
            (await core.Supplier.get(this.options.baseUrl)) ??
            (await core.Supplier.get(this.options.environment)) ??
            environments.ElevenLabsEnvironment.Production;
        const wsUrl = baseUrl.replace(/^https?:\/\//i, (match: string) =>
            match.toLowerCase() === "https://" ? "wss://" : "ws://",
        );

        const params = new URLSearchParams();
        if (options.modelId !== undefined) {
            params.append("model_id", options.modelId);
        }
        if (options.languageCode !== undefined) {
            params.append("language_code", options.languageCode);
        }
        if (options.outputFormat !== undefined) {
            params.append("output_format", options.outputFormat);
        }
        if (options.inactivityTimeout !== undefined) {
            if (
                !Number.isInteger(options.inactivityTimeout) ||
                options.inactivityTimeout < 1 ||
                options.inactivityTimeout > 180
            ) {
                throw new Error("inactivityTimeout must be an integer between 1 and 180");
            }
            params.append("inactivity_timeout", options.inactivityTimeout.toString());
        }
        if (options.syncAlignment !== undefined) {
            params.append("sync_alignment", options.syncAlignment.toString());
        }
        if (options.autoMode !== undefined) {
            params.append("auto_mode", options.autoMode.toString());
        }
        if (options.applyTextNormalization !== undefined) {
            params.append("apply_text_normalization", options.applyTextNormalization);
        }
        if (options.seed !== undefined) {
            if (!Number.isInteger(options.seed) || options.seed < 0 || options.seed > 4294967295) {
                throw new Error("seed must be an integer between 0 and 4294967295");
            }
            params.append("seed", options.seed.toString());
        }
        if (options.enableSsmlParsing !== undefined) {
            params.append("enable_ssml_parsing", options.enableSsmlParsing.toString());
        }
        if (options.enableLogging !== undefined) {
            params.append("enable_logging", options.enableLogging.toString());
        }
        if (options.token !== undefined) {
            params.append("single_use_token", options.token);
        }

        const base = `${wsUrl}/v1/text-to-speech/${encodeURIComponent(options.voiceId)}/stream-input`;
        const query = params.toString();
        return query ? `${base}?${query}` : base;
    }

    private open(
        options: TextToSpeechRealtimeOptions,
        headers: Record<string, string>,
        uri: string,
        onAuthRejected?: () => void,
    ): Promise<TextToSpeechRealtimeConnection> {
        // Build the first message before opening the socket, so invalid settings
        // fail the call instead of a half-open connection.
        const initialize: ElevenLabs.InitializeConnection = {
            text: " ",
            voiceSettings: options.voiceSettings,
            generationConfig: options.generationConfig,
            pronunciationDictionaryLocators: options.pronunciationDictionaryLocators,
        };
        const initializeMessage = JSON.stringify(
            serializers.InitializeConnection.jsonOrThrow(initialize, SERIALIZER_OPTIONS),
        );

        return new Promise((resolve, reject) => {
            const connection = new TextToSpeechRealtimeConnection(onAuthRejected);
            const websocket = new WebSocket(uri, {
                headers,
                handshakeTimeout: options.handshakeTimeoutMs ?? DEFAULT_HANDSHAKE_TIMEOUT_MS,
            });

            const removeHandshakeListeners = () => {
                websocket.off("error", onHandshakeError);
                websocket.off("close", onHandshakeClose);
            };
            // Stays attached until the socket opens or closes: ws can emit more than one
            // error, and an "error" event without a listener would crash the process.
            const onHandshakeError = (error: Error) => {
                if (/\b401\b/.test(error.message)) {
                    onAuthRejected?.();
                }
                reject(error);
            };
            const onHandshakeClose = (code: number, reason: Buffer) => {
                removeHandshakeListeners();
                reject(
                    new Error(`WebSocket closed before opening (code ${code}${reason?.length ? `: ${reason}` : ""})`),
                );
            };
            websocket.on("error", onHandshakeError);
            websocket.on("close", onHandshakeClose);

            websocket.once("open", () => {
                removeHandshakeListeners();
                connection.setWebSocket(websocket);
                websocket.send(initializeMessage);
                resolve(connection);
            });
        });
    }
}
