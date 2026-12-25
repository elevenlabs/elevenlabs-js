import { AsyncLocalStorage } from "node:async_hooks";
import { EventEmitter } from "node:events";
import WebSocket from "ws";
import {
    isAbortError,
    type IncomingMessage,
    type SpeechEngineEventMap,
    type SpeechEngineEventName,
    type TranscriptMessage,
    type WebSocketLike,
} from "./types";
import { SDK_VERSION } from "../../version";
import { AUTH_SCHEME_HS256, AUTH_SCHEME_MLDSA, AUTH_SCHEME_NONE, type AuthScheme } from "./upstreamAuth";

const SDK_NAME = "elevenlabs-js";

/** One user transcript and the handlers answering it. */
interface Turn {
    session: SpeechEngineSession;
    signal: AbortSignal;
    /** True until every handler's promise settles. */
    running: boolean;
}

/** The turn the current code was called from, so `sendResponse()` can tell whose reply it was given. */
const turnContext = new AsyncLocalStorage<Turn>();

/**
 * Wraps a WebSocket connection from the ElevenLabs Speech Engine API into a
 * typed, event-driven session.
 *
 * The ElevenLabs API connects to the developer's server via WebSocket. Each
 * connection represents one conversation. The session emits events for
 * transcripts and lifecycle changes, and provides methods to send LLM
 * responses back. When a new transcript arrives, the previous transcript's
 * abort signal is fired automatically, cancelling any in-flight LLM call.
 *
 * @example
 * ```typescript
 * import { SpeechEngine } from "@elevenlabs/elevenlabs-js";
 *
 * wss.on("connection", (ws) => {
 *     const session = new SpeechEngine.Session(ws);
 *
 *     session.on(SpeechEngine.USER_TRANSCRIPT, async (transcript, signal) => {
 *         const response = await llm.generate(transcript, { signal });
 *         session.sendResponse(response);
 *     });
 * });
 * ```
 */
export class SpeechEngineSession {
    private ws: WebSocketLike;
    private emitter = new EventEmitter();
    private currentAbortController: AbortController | null = null;
    private currentEventId: number | undefined;
    private inTranscriptHandler = false;
    private _conversationId: string | undefined;
    private closed = false;
    private log: (...args: unknown[]) => void;

    private authScheme: AuthScheme | undefined;

    /**
     * @param options.authScheme How the connection was verified; when set, the session answers `init` with an
     *     `init_ack` that reports it (and this SDK's name and version) to ElevenLabs.
     */
    constructor(ws: WebSocketLike, options?: { debug?: boolean; authScheme?: AuthScheme }) {
        const scheme = options?.authScheme;
        if (scheme !== undefined && scheme !== AUTH_SCHEME_MLDSA && scheme !== AUTH_SCHEME_HS256 && scheme !== AUTH_SCHEME_NONE) {
            throw new Error(`unknown authScheme: ${String(scheme)}`);
        }
        this.ws = ws;
        this.authScheme = scheme;
        this.log = options?.debug ? (...args: unknown[]) => console.log("[SpeechEngine]", ...args) : () => {};
        this.setupWebSocket();
    }

    // -----------------------------------------------------------------------
    // Event emitter interface
    // -----------------------------------------------------------------------

    on<E extends SpeechEngineEventName>(
        event: E,
        listener: (...args: SpeechEngineEventMap[E]) => void,
    ): this {
        this.emitter.on(event, listener as (...args: any[]) => void);
        return this;
    }

    off<E extends SpeechEngineEventName>(
        event: E,
        listener: (...args: SpeechEngineEventMap[E]) => void,
    ): this {
        this.emitter.off(event, listener as (...args: any[]) => void);
        return this;
    }

    once<E extends SpeechEngineEventName>(
        event: E,
        listener: (...args: SpeechEngineEventMap[E]) => void,
    ): this {
        this.emitter.once(event, listener as (...args: any[]) => void);
        return this;
    }

    // -----------------------------------------------------------------------
    // Sending responses
    // -----------------------------------------------------------------------

    /**
     * Send an LLM response back to the Speech Engine API for TTS synthesis.
     *
     * Accepts a complete string, an `AsyncIterable<string>` for streaming
     * token-by-token responses, or an LLM stream that yields event objects
     * (e.g. an OpenAI Responses API stream). Event objects are automatically
     * parsed to extract text deltas.
     *
     * A reply from a handler that a newer transcript has interrupted is dropped,
     * even if the handler never looked at its abort signal. This covers handlers
     * that are still running, so await the work that leads up to the reply.
     */
    sendResponse(response: string | AsyncIterable<unknown>): Promise<void> {
        if (this.closed) {
            throw new Error("Cannot send response: session is closed");
        }
        if (!this.inTranscriptHandler) {
            console.warn(
                "[SpeechEngine] sendResponse() called outside of an onTranscript handler. " +
                "Responses can only be sent in reply to a user transcript. " +
                "To have the agent speak first, set a first message in your Speech Engine conversation config on the client.",
            );
            return Promise.resolve();
        }
        // `currentEventId` already belongs to the newer transcript, so sending this
        // would answer the new question with the reply to the old one. A turn whose
        // handlers are done doesn't count: a connection opened during that turn and
        // reused later still runs its callbacks in that turn's context.
        const turn = turnContext.getStore();
        if (turn?.session === this && turn.running && turn.signal.aborted) {
            this.log(`dropping late response from an interrupted handler, event_id=${this.currentEventId} is current`);
            return Promise.resolve();
        }
        if (typeof response === "string") {
            this.log(`sending string response: "${response}", event_id=${this.currentEventId}`);
            this.sendAgentResponse(response, false);
            this.sendAgentResponse("", true);
            return Promise.resolve();
        } else {
            this.log(`starting streamed response, event_id=${this.currentEventId}`);
            return this.streamResponse(response).catch((err) => {
                if (isAbortError(err)) return;
                this.emitError(err instanceof Error ? err : new Error(String(err)));
            });
        }
    }

    /**
     * Close the session and the underlying WebSocket connection.
     */
    close(): void {
        if (this.closed) return;
        this.closed = true;
        this.inTranscriptHandler = false;
        this.abortCurrent();
        this.ws.close();
    }

    /**
     * The conversation ID assigned by the Speech Engine API, available after
     * the `init` event.
     */
    get conversationId(): string | undefined {
        return this._conversationId;
    }

    /**
     * Whether the session is still open.
     */
    get isOpen(): boolean {
        return !this.closed && this.ws.readyState === WebSocket.OPEN;
    }

    // -----------------------------------------------------------------------
    // Internals
    // -----------------------------------------------------------------------

    /**
     * Emits the "error" event when a listener is attached. An unhandled
     * "error" event on a plain EventEmitter throws and would take down the
     * whole process (including every other live session), so the error is
     * logged instead when nobody is listening, mirroring
     * RealtimeConnection.fail().
     */
    private emitError(err: Error): void {
        if (this.emitter.listenerCount("error") > 0) {
            this.emitter.emit("error", err);
        } else {
            console.error(err);
        }
    }

    private setupWebSocket(): void {
        this.ws.on("message", (data: WebSocket.Data) => {
            try {
                const msg = JSON.parse(data.toString()) as IncomingMessage;
                this.handleMessage(msg);
            } catch (err) {
                this.emitError(err instanceof Error ? err : new Error(String(err)));
            }
        });

        this.ws.on("close", () => {
            this.closed = true;
            this.inTranscriptHandler = false;
            this.abortCurrent();
            this.emitter.emit("disconnected");
        });

        this.ws.on("error", (err: Error) => {
            this.emitError(err);
        });
    }

    private handleMessage(msg: IncomingMessage): void {
        switch (msg.type) {
            case "init": {
                this._conversationId = msg.conversation_id;
                this.log(`session initialized, conversation_id=${msg.conversation_id}`);
                if (this.authScheme !== undefined) {
                    this.send({ type: "init_ack", auth_scheme: this.authScheme, sdk_name: SDK_NAME, sdk_version: SDK_VERSION });
                }
                this.emitter.emit("init", msg.conversation_id);
                break;
            }

            case "user_transcript": {
                if (msg.event_id !== undefined && msg.event_id === this.currentEventId && this.currentAbortController !== null) {
                    this.log(`skipping duplicate transcript, event_id=${msg.event_id}`);
                    break;
                }

                const wasActive = this.currentAbortController !== null;
                this.abortCurrent();
                if (wasActive) {
                    this.log(`interrupted: aborting previous response (event_id=${this.currentEventId}) for new transcript (event_id=${msg.event_id})`);
                }
                this.currentAbortController = new AbortController();
                this.currentEventId = msg.event_id;
                this.log(`received transcript, event_id=${msg.event_id}, messages=${msg.user_transcript.length}`);

                this.inTranscriptHandler = true;
                this.runTranscriptHandlers(msg.user_transcript, this.currentAbortController.signal);
                break;
            }

            case "ping": {
                this.send({ type: "pong" });
                break;
            }

            case "close": {
                this.inTranscriptHandler = false;
                this.abortCurrent();
                this.emitter.emit("close");
                break;
            }

            case "error": {
                this.emitError(new Error(msg.message));
                break;
            }

            default: {
                // Unknown message types are silently ignored so the SDK
                // stays forward-compatible as the protocol evolves.
                break;
            }
        }
    }

    /**
     * Calls the transcript handlers like `emit()` would, but keeps their promises:
     * they say when the turn is over, and a rejection (usually the LLM call that
     * was just aborted) must not become an unhandled one, which ends the process.
     */
    private runTranscriptHandlers(transcript: TranscriptMessage[], signal: AbortSignal): void {
        const turn: Turn = { session: this, signal, running: true };
        const handled: Promise<void>[] = [];
        try {
            for (const listener of this.emitter.rawListeners("user_transcript")) {
                const result = turnContext.run(turn, () => listener.call(this.emitter, transcript, signal));
                handled.push(
                    Promise.resolve(result).catch((err) => {
                        if (isAbortError(err)) return;
                        this.emitError(err instanceof Error ? err : new Error(String(err)));
                    }),
                );
            }
        } finally {
            // A listener that throws stops the later ones, like in `emit()`, but
            // the promises of the earlier ones still need handling.
            void Promise.all(handled).then(() => {
                turn.running = false;
            });
        }
    }

    private async streamResponse(stream: AsyncIterable<unknown>): Promise<void> {
        const eventId = this.currentEventId;
        let chunks = 0;
        for await (const chunk of stream) {
            if (this.closed) {
                this.log(`stream stopped: session closed after ${chunks} chunks, event_id=${eventId}`);
                return;
            }
            const text = this.extractText(chunk);
            if (text) {
                chunks++;
                this.sendAgentResponse(text, false, eventId);
            }
        }
        if (!this.closed) {
            this.log(`stream complete: ${chunks} chunks sent, event_id=${eventId}`);
            this.sendAgentResponse("", true, eventId);
        }
    }

    /**
     * Extract text content from a stream chunk. Handles plain strings and
     * common LLM stream event formats:
     *
     * - OpenAI Responses API (`response.output_text.delta`)
     * - OpenAI Chat Completions API (`choices[0].delta.content`)
     * - Anthropic Messages API (`content_block_delta` with `text_delta`)
     * - Google Gemini API (text parts of `candidates[0].content.parts`, excluding thoughts)
     */
    private extractText(chunk: unknown): string | null {
        if (typeof chunk === "string") return chunk;
        if (typeof chunk !== "object" || chunk === null) return null;

        const event = chunk as Record<string, unknown>;

        // OpenAI Responses API: { type: "response.output_text.delta", delta: "text" }
        if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
            return event.delta;
        }

        // OpenAI Chat Completions API: { choices: [{ delta: { content: "text" } }] }
        if (Array.isArray(event.choices)) {
            const content = (event.choices[0] as Record<string, unknown>)?.delta;
            if (typeof content === "object" && content !== null && typeof (content as Record<string, unknown>).content === "string") {
                return (content as Record<string, unknown>).content as string;
            }
        }

        // Anthropic Messages API: { type: "content_block_delta", delta: { type: "text_delta", text: "text" } }
        if (event.type === "content_block_delta" && typeof event.delta === "object" && event.delta !== null) {
            const delta = event.delta as Record<string, unknown>;
            if (delta.type === "text_delta" && typeof delta.text === "string") {
                return delta.text;
            }
        }

        // Google Gemini API: { candidates: [{ content: { parts: [{ text: "text" }] } }] }
        if (Array.isArray(event.candidates)) {
            const content = (event.candidates[0] as Record<string, unknown>)?.content;
            if (typeof content === "object" && content !== null) {
                const parts = (content as Record<string, unknown>).parts;
                if (Array.isArray(parts) && parts.length > 0) {
                    const texts: string[] = [];
                    for (const part of parts as Array<Record<string, unknown> | null | undefined>) {
                        if (part?.thought === true) continue;
                        if (typeof part?.text === "string") texts.push(part.text);
                    }
                    if (texts.length > 0) return texts.join("");
                }
            }
        }

        return null;
    }

    private sendAgentResponse(content: string, isFinal: boolean, eventId?: number): void {
        this.send({ type: "agent_response", content, event_id: eventId ?? this.currentEventId, is_final: isFinal });
    }

    private send(msg: Record<string, unknown>): void {
        if (this.closed) return;
        this.ws.send(JSON.stringify(msg));
    }

    private abortCurrent(): void {
        if (this.currentAbortController) {
            this.currentAbortController.abort();
            this.currentAbortController = null;
        }
    }
}
