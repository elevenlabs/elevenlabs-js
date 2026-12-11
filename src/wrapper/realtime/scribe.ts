import type { SpeechToTextClient } from "../../api/resources/speechToText/client/Client";
import WebSocket from "ws";
import { RealtimeConnection, RealtimeEvents } from "./connection";
import * as core from "../../core";
import * as environments from "../../environments";
import { getWifAuth } from "../wif/auth";

export enum AudioFormat {
    PCM_8000 = "pcm_8000",
    PCM_16000 = "pcm_16000",
    PCM_22050 = "pcm_22050",
    PCM_24000 = "pcm_24000",
    PCM_44100 = "pcm_44100",
    PCM_48000 = "pcm_48000",
    ULAW_8000 = "ulaw_8000",
}

export enum CommitStrategy {
    MANUAL = "manual",
    VAD = "vad",
}

/**
 * Entity categories accepted by {@link BaseOptions.entityDetection}.
 * `"all"` enables every supported entity type.
 */
export type EntityDetectionCategory = "all" | "pii" | "phi" | "pci" | "other" | "offensive_language";

/**
 * A value accepted by {@link BaseOptions.entityDetection}: either one of the
 * {@link EntityDetectionCategory} values, or a specific entity type such as
 * `"email_address"` or `"credit_card"`.
 */
// The `string & {}` union member keeps autocomplete for the known categories
// while still accepting any specific entity type the API supports.
export type EntityDetectionOption = EntityDetectionCategory | (string & {});

/**
 * How {@link BaseOptions.entityRedaction} replaces each redacted entity:
 * `"redacted"` with `{REDACTED}`, `"entity_type"` with `{ENTITY_TYPE}`, or
 * `"enumerated_entity_type"` with `{ENTITY_TYPE_N}`, numbering each occurrence.
 */
export type EntityRedactionMode = "redacted" | "entity_type" | "enumerated_entity_type";

interface BaseOptions {
    /**
     * Strategy for committing transcriptions.
     * @default CommitStrategy.MANUAL
     */
    commitStrategy?: CommitStrategy;
    /**
     * Silence threshold in seconds for VAD (Voice Activity Detection).
     * Must be a positive number between 0.3 and 3.0
     */
    vadSilenceThresholdSecs?: number;
    /**
     * Threshold for voice activity detection.
     * Must be between 0.1 and 0.9.
     */
    vadThreshold?: number;
    /**
     * Minimum speech duration in milliseconds.
     * Must be a positive integer between 50 and 2000.
     */
    minSpeechDurationMs?: number;
    /**
     * Minimum silence duration in milliseconds.
     * Must be a positive integer between 50 and 2000.
     */
    minSilenceDurationMs?: number;
    /**
     * Model ID to use for transcription.
     * Must be a valid model ID.
     */
    modelId: string;
    /**
     * An ISO-639-1 or ISO-639-3 language_code corresponding to the language of the audio file.
     * Can sometimes improve transcription performance if known beforehand.
     */
    languageCode?: string;
    /**
     * Additional ISO-639-1 or ISO-639-3 language codes that may be present in the audio.
     * Providing them makes language identification more reliable by only focusing on a
     * certain set of languages. Each code is validated the same way as languageCode.
     */
    secondaryLanguages?: string[];
    /**
     * Whether to receive a committed_transcript_with_timestamps event which includes word-level timestamps.
     * @default false
     */
    includeTimestamps?: boolean;
    /**
     * Whether to receive language detection in a delayed final transcript message.
     * When enabled, an additional message with the detected language_code is sent after each commit.
     * @default false
     */
    includeLanguageDetection?: boolean;
    /**
     * List of keyterms to bias the model towards.
     * Maximum 50 keyterms, each up to 20 characters.
     */
    keyterms?: string[];
    /**
     * If true, removes filler words, false starts and disfluencies from the transcript.
     * @default false
     */
    noVerbatim?: boolean;
    /**
     * Add the words of every partial_transcript, each with a speaker_id (speaker_0, speaker_1, ...)
     * once the speaker is identified, null until then. After each committed_transcript, a
     * diarized_transcript event carries its words with their final speakers. Speaker IDs found to
     * be the same person are reported in speakers_merged events.
     *
     * @remarks
     * scribe_v3_live only. Cannot be combined with filterBackgroundAudio.
     * @default false
     */
    diarize?: boolean;
    /**
     * Infer speaker names from the conversation (introductions, greetings, people addressed by name).
     * The names are delivered in speaker_names events, each carrying the full current map of
     * speaker_id to name, sent each time it changes.
     *
     * @remarks
     * Requires diarize. Cannot be combined with entityRedaction.
     * @default false
     */
    inferSpeakerNames?: boolean;
    /**
     * Detect entities on committed transcripts. Accepts `"all"`, a single entity type or
     * category, or a list of types/categories. Detected entities are delivered in a separate
     * committed_transcript_entities event with their text, type, and character positions.
     */
    entityDetection?: EntityDetectionOption | EntityDetectionOption[];
    /**
     * Redact entities from committed transcripts. Accepts the same values as entityDetection.
     * The redacted text is delivered in a separate redacted_transcript event containing the
     * committed text and the redacted text. Cannot be combined with transcriptEdit or inferSpeakerNames.
     */
    entityRedaction?: EntityDetectionOption | EntityDetectionOption[];
    /**
     * How redacted entities are replaced. Only used when entityRedaction is set.
     * @default "enumerated_entity_type"
     */
    entityRedactionMode?: EntityRedactionMode;
    /**
     * Natural-language instruction applied to each committed transcript (max 2000 characters).
     * The edited text is delivered in a separate edited_transcript event containing the
     * committed text and the edited text.
     *
     * @remarks
     * Cannot be combined with entityDetection or entityRedaction. Adds a 30% premium to the base transcription
     * cost, billed for at least 10 seconds of audio per committed transcript.
     */
    transcriptEdit?: string;
    /**
     * Enable background speech filtering to reduce false activations from nearby conversations
     * and ambient noise. When enabled without an explicit vadThreshold, the server applies a
     * lower default threshold.
     *
     * @remarks
     * Cannot be combined with diarize.
     * @default false
     */
    filterBackgroundAudio?: boolean;
    /**
     * When set to false, zero retention mode is used for the request. History features are
     * unavailable for the request. Zero retention mode may only be used by enterprise customers.
     * @default true
     */
    enableLogging?: boolean;
    /**
     * A single-use token used to authenticate the session instead of an API key.
     * Useful for connecting from a client, where an API key should not be exposed.
     *
     * @remarks
     * The token takes precedence over any configured API key: when one is
     * provided the `xi-api-key` header is not sent, so the key is never
     * transmitted for a session it would not be used to authenticate.
     *
     * Generate one with `client.tokens.singleUse.create()`.
     */
    token?: string;
    /**
     * Keep the session going across a dropped connection. When the connection drops
     * unexpectedly, the client reconnects with backoff, resends the audio the server
     * had not committed, and continues the same session: committed transcripts are
     * delivered once each, in order. Audio sent while reconnecting is held and sent
     * once the session continues.
     *
     * @remarks
     * Emits {@link RealtimeEvents.RECONNECTING} before each attempt, then
     * {@link RealtimeEvents.SESSION_RESUMED} when the session continues, or
     * {@link RealtimeEvents.SESSION_STATE_RESET} followed by
     * {@link RealtimeEvents.SESSION_STARTED} when a new session had to be started.
     * The connection closes as it would without this option once the server refuses the
     * reconnect, after 15 attempts, or 10 minutes after the drop.
     *
     * Sessions the server cannot resume behave exactly as without this option: its
     * session_started then carries no resume_token. This includes sessions with
     * enableLogging set to false, filterBackgroundAudio, or a single-use token.
     *
     * Sent audio is kept in memory to resend: about the last minute while connected,
     * and everything sent while reconnecting, up to 11 minutes in all.
     * @default false
     */
    sessionResume?: boolean;
}

export interface AudioOptions extends BaseOptions {
    audioFormat: AudioFormat;
    sampleRate: number;
    url?: never;
}

/**
 * Options for streaming audio from a URL.
 * @remarks
 * **Node.js only**: Requires ffmpeg to be installed and available in PATH.
 * This will not work in browsers, Deno, or Cloudflare Workers.
 */
export interface UrlOptions extends BaseOptions {
    url: string;
    audioFormat?: never;
    sampleRate?: never;
}

/**
 * Real-time speech-to-text transcription client.
 * @remarks
 * **Node.js only**: This class uses Node.js-specific APIs (WebSocket from 'ws', child_process).
 * It will not work in browsers, Deno, or Cloudflare Workers without modifications.
 */
export class ScribeRealtime {
    private options: SpeechToTextClient.Options;

    constructor(options: SpeechToTextClient.Options = {}) {
        this.options = options;
    }

    private async getWebSocketUri(): Promise<string> {
        // Get base URL from options, preferring baseUrl, then environment, then default Production
        const baseUrl =
            (await core.Supplier.get(this.options.baseUrl)) ??
            (await core.Supplier.get(this.options.environment)) ??
            environments.ElevenLabsEnvironment.Production;

        // Convert HTTP(S) to WS(S)
        const wsUrl = baseUrl.replace(/^https?:\/\//i, (match: string) =>
            match.toLowerCase() === "https://" ? "wss://" : "ws://"
        );

        return `${wsUrl}/v1/speech-to-text/realtime`;
    }

    private async checkFfmpegInstalled(): Promise<void> {
        try {
            const { execSync } = await import("node:child_process");
            const command = process.platform === "win32" ? "where ffmpeg" : "which ffmpeg";
            execSync(command, { stdio: "ignore" });
        } catch {
            throw new Error(
                "ffmpeg is required for URL streaming but was not found. " +
                "Please install ffmpeg and ensure it is available in your PATH. " +
                "Visit https://ffmpeg.org/download.html for installation instructions."
            );
        }
    }

    private async buildWebSocketUri(options: AudioOptions | UrlOptions): Promise<string> {
        const baseUri = await this.getWebSocketUri();
        const params = new URLSearchParams();

        // Model ID is required, so no check required
        params.append("model_id", options.modelId);

        // Add optional parameters if provided, with validation
        if (options.commitStrategy !== undefined) {
            params.append("commit_strategy", options.commitStrategy);
        }
        if (options.audioFormat !== undefined) {
            params.append("audio_format", options.audioFormat);
        }
        if (options.vadSilenceThresholdSecs !== undefined) {
            if (options.vadSilenceThresholdSecs < 0.3 || options.vadSilenceThresholdSecs > 3.0) {
                throw new Error("vadSilenceThresholdSecs must be between 0.3 and 3.0");
            }
            params.append("vad_silence_threshold_secs", options.vadSilenceThresholdSecs.toString());
        }
        if (options.vadThreshold !== undefined) {
            if (options.vadThreshold < 0.1 || options.vadThreshold > 0.9) {
                throw new Error("vadThreshold must be between 0.1 and 0.9");
            }
            params.append("vad_threshold", options.vadThreshold.toString());
        }
        if (options.minSpeechDurationMs !== undefined) {
            if (options.minSpeechDurationMs < 50 || options.minSpeechDurationMs > 2000) {
                throw new Error("minSpeechDurationMs must be between 50 and 2000");
            }
            params.append("min_speech_duration_ms", options.minSpeechDurationMs.toString());
        }
        if (options.minSilenceDurationMs !== undefined) {
            if (options.minSilenceDurationMs < 50 || options.minSilenceDurationMs > 2000) {
                throw new Error("minSilenceDurationMs must be between 50 and 2000");
            }
            params.append("min_silence_duration_ms", options.minSilenceDurationMs.toString());
        }

        if (options.languageCode !== undefined) {
            params.append("language_code", options.languageCode);
        }

        if (options.secondaryLanguages !== undefined) {
            for (const language of options.secondaryLanguages) {
                params.append("secondary_languages", language);
            }
        }

        if (options.includeTimestamps !== undefined) {
            params.append("include_timestamps", options.includeTimestamps.toString());
        }

        if (options.includeLanguageDetection !== undefined) {
            params.append("include_language_detection", options.includeLanguageDetection.toString());
        }

        if (options.keyterms !== undefined) {
            for (const term of options.keyterms) {
                params.append("keyterms", term);
            }
        }
        if (options.noVerbatim !== undefined) {
            params.append("no_verbatim", options.noVerbatim ? "true" : "false");
        }

        if (options.diarize !== undefined) {
            params.append("diarize", options.diarize.toString());
        }

        if (options.inferSpeakerNames !== undefined) {
            params.append("infer_speaker_names", options.inferSpeakerNames.toString());
        }

        if (options.entityDetection !== undefined) {
            const entityDetection = Array.isArray(options.entityDetection)
                ? options.entityDetection
                : [options.entityDetection];
            for (const entity of entityDetection) {
                params.append("entity_detection", entity);
            }
        }

        if (options.entityRedaction !== undefined) {
            const entityRedaction = Array.isArray(options.entityRedaction)
                ? options.entityRedaction
                : [options.entityRedaction];
            for (const entity of entityRedaction) {
                params.append("entity_redaction", entity);
            }
        }

        if (options.entityRedactionMode !== undefined) {
            params.append("entity_redaction_mode", options.entityRedactionMode);
        }

        if (options.transcriptEdit !== undefined) {
            params.append("transcript_edit", options.transcriptEdit);
        }

        if (options.filterBackgroundAudio !== undefined) {
            params.append("filter_background_audio", options.filterBackgroundAudio.toString());
        }

        if (options.enableLogging !== undefined) {
            params.append("enable_logging", options.enableLogging.toString());
        }

        if (options.token !== undefined) {
            params.append("token", options.token);
        }

        if (options.sessionResume) {
            params.append("enable_session_resume", "true");
        }

        const queryString = params.toString();
        return queryString ? `${baseUri}?${queryString}` : baseUri;
    }

    /**
     * Establishes a WebSocket connection for real-time speech-to-text transcription.
     *
     * @param options - Configuration options for the connection
     * @returns A promise that resolves to a RealtimeConnection instance
     *
     * @remarks
     * **Node.js only**: This method uses Node.js-specific APIs.
     *
     * When using `UrlOptions` with a URL, ffmpeg must be installed and available in PATH.
     * The SDK will automatically convert the stream to 16kHz mono PCM format.
     *
     * @example
     * ```typescript
     * // Manual audio streaming
     * const connection = await client.speechToText.realtime.connect({
     *     modelId: "scribe_v2_realtime",
     *     audioFormat: AudioFormat.PCM_16000,
     *     sampleRate: 16000,
     * });
     *
     * // Automatic URL streaming (requires ffmpeg)
     * const connection = await client.speechToText.realtime.connect({
     *     modelId: "scribe_v2_realtime",
     *     url: "https://example.com/stream.mp3",
     * });
     *
     * // Authenticating with a single-use token instead of an API key
     * const connection = await client.speechToText.realtime.connect({
     *     modelId: "scribe_v2_realtime",
     *     audioFormat: AudioFormat.PCM_16000,
     *     sampleRate: 16000,
     *     token: singleUseToken,
     * });
     * ```
     */
    public async connect(options: AudioOptions | UrlOptions): Promise<RealtimeConnection> {
        // A single-use token authenticates the session on its own and takes
        // precedence server-side, so an API key is neither required nor sent
        // alongside one.
        const usingToken = options.token !== undefined;

        // Workload identity federation: the handshake carries the WIF bearer token instead of an API key.
        const wif = usingToken ? undefined : getWifAuth(this.options);
        if (wif !== undefined) {
            if (!options.modelId) {
                throw new Error("modelId is required");
            }
            // Build the URI once and check that same URI before it gets the token.
            const uri = await this.buildWebSocketUri(options);
            const headers = await wif.headers(uri);
            let token = headers.Authorization.slice("Bearer ".length);
            const connection = await this.open(options, headers, uri, async () => {
                const refreshed = await wif.headers(uri);
                token = refreshed.Authorization.slice("Bearer ".length);
                return refreshed;
            });
            // The server accepts first and rejects in-band, so no handshake 401 is ever seen; without
            // this, every reconnect would reuse the rejected token until it expires.
            connection.on(RealtimeEvents.AUTH_ERROR, () => wif.manager.invalidate(token));
            return connection;
        }

        let apiKey = usingToken ? undefined : this.options.apiKey;
        if (!apiKey && !usingToken) {
            throw new Error("API key is required");
        }

        // Resolve API key if it's a function or promise
        if (typeof apiKey === "function") {
            apiKey = apiKey();
        }
        if (apiKey instanceof Promise) {
            apiKey = await apiKey;
        }

        if (!apiKey && !usingToken) {
            throw new Error("API key is required");
        }

        if (!options.modelId) {
            throw new Error("modelId is required");
        }

        return this.open(options, apiKey ? { "xi-api-key": apiKey as string } : {});
    }

    private async open(
        options: AudioOptions | UrlOptions,
        headers: Record<string, string>,
        prebuiltUri?: string,
        refreshHeaders?: () => Promise<Record<string, string>>,
    ): Promise<RealtimeConnection> {
        // Create connection object first so users can attach event listeners before messages arrive
        const sampleRate = "url" in options ? 16000 : options.sampleRate;
        const connection = new RealtimeConnection(sampleRate);

        // Build WebSocket URI with query parameters
        const uri = prebuiltUri ?? (await this.buildWebSocketUri(options));

        if (options.sessionResume) {
            connection.enableSessionResume({
                bytesPerSample: options.audioFormat === AudioFormat.ULAW_8000 ? 1 : 2,
                openSocket: async (resumeHeaders) =>
                    new WebSocket(uri, {
                        headers: { ...(refreshHeaders ? await refreshHeaders() : headers), ...resumeHeaders },
                    }),
            });
        }

        return new Promise((resolve) => {
            const websocket = new WebSocket(uri, { headers });

            // Attach websocket to connection immediately so error handlers are registered
            // This ensures errors during handshake (like 403) are properly emitted via event emitter
            connection.setWebSocket(websocket);

            // Resolve immediately with connection so users can attach listeners
            resolve(connection);

            websocket.on("open", () => {
                // If UrlOptions, start streaming from URL with ffmpeg
                if ("url" in options) {
                    const commitStrategy = options.commitStrategy ?? CommitStrategy.MANUAL;
                    this.streamFromUrl(options as UrlOptions, connection, commitStrategy).catch((error: unknown) => {
                        connection.fail(error instanceof Error ? error : new Error(String(error)));
                    });
                }
            });
        });
    }

    private async streamFromUrl(options: UrlOptions, connection: RealtimeConnection, commitStrategy: CommitStrategy): Promise<void> {
        // Check if ffmpeg is installed before attempting to use it
        await this.checkFfmpegInstalled();

        // Dynamically import spawn to avoid bundling issues in non-Node.js environments
        const { spawn } = await import("node:child_process");

        // Spawn ffmpeg to convert the stream to 16kHz mono PCM
        const ffmpegProcess = spawn("ffmpeg", [
            "-hide_banner",          // no version banner, so stderr holds only the diagnostics
            "-i", options.url,
            "-f", "s16le",           // 16-bit PCM, little-endian
            "-acodec", "pcm_s16le",  // PCM codec
            "-ar", "16000",          // 16kHz sample rate
            "-ac", "1",              // mono (1 channel)
            "pipe:1"                 // output to stdout
        ]);

        connection.setFfmpegProcess(ffmpegProcess);

        // Audio decoded while reconnecting would only pile up in the resume buffer.
        connection.on(RealtimeEvents.RECONNECTING, () => ffmpegProcess.stdout?.pause());
        const resumeReading = () => connection.whenLive(() => ffmpegProcess.stdout?.resume());
        connection.on(RealtimeEvents.SESSION_RESUMED, resumeReading);
        connection.on(RealtimeEvents.SESSION_STARTED, resumeReading);

        // Set once the stream has been reported as failed, so a spawn error that is
        // followed by a close event is reported only once.
        let failed = false;
        // The last few hundred characters ffmpeg wrote to stderr, to explain a failure.
        let stderrTail = "";

        const failStream = (error: Error) => {
            if (failed) {
                return;
            }
            failed = true;
            // When the connection is already closed (the caller or the server closed it
            // and cleanup killed ffmpeg), there is nobody left to tell.
            if (connection.isOpen()) {
                connection.fail(error);
            }
        };

        ffmpegProcess.stdout?.on("data", (chunk: Buffer) => {
            // A chunk can still arrive after the socket closed; sending it would throw
            // from inside this stream listener and crash the process.
            if (failed || !connection.isOpen()) {
                return;
            }
            const base64Audio = chunk.toString("base64");
            connection.send({
                audioBase64: base64Audio,
            });
        });

        ffmpegProcess.stderr?.on("data", (data) => {
            // ffmpeg outputs progress info to stderr, only log errors
            const message = data.toString();
            stderrTail = (stderrTail + message).slice(-500);
            if (message.includes("Error") || message.includes("error")) {
                console.error("ffmpeg error:", message);
            }
        });

        ffmpegProcess.on("error", (error: Error) => {
            failStream(new Error(`ffmpeg failed to run: ${error.message}`));
        });

        // "close" fires after ffmpeg has exited and its output has been fully read, so
        // this is the point where we know whether the stream succeeded.
        ffmpegProcess.on("close", (code: number | null, signal: NodeJS.Signals | null) => {
            if (failed || !connection.isOpen()) {
                // Either the failure was already reported, or the connection was closed
                // mid-stream and ffmpeg was killed as part of the cleanup.
                return;
            }

            if (code !== 0) {
                const reason = code !== null ? `exited with code ${code}` : `was terminated by ${signal}`;
                const details = stderrTail.trim();
                failStream(new Error(`ffmpeg ${reason} while streaming the URL${details ? `: ${details}` : ""}`));
                return;
            }

            if (commitStrategy === CommitStrategy.MANUAL) {
                // Manual strategy: commit to process segment transcription, then close
                connection.commit();
            }
            // Close once no more audio will be sent, after any audio held for a
            // reconnect has gone out
            connection.closeWhenSent();
        });
    }
}

