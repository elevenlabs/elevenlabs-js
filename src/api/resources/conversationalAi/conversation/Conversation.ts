import { EventEmitter } from "events";
import WebSocket from "ws";
import { ElevenLabsClient } from "../../../../Client";
import * as core from "../../../../core";
import { ElevenLabsEnvironment } from "../../../../environments";
import { SDK_VERSION } from "../../../../version";
import { AudioInterface } from "./AudioInterface";
import { ClientTools } from "./ClientTools";
import { ConversationInitiationData } from "./ConversationConfig";
import {
    ClientToOrchestratorEvent,
    UserMessageClientToOrchestratorEvent,
    UserActivityClientToOrchestratorEvent,
    ContextualUpdateClientToOrchestratorEvent,
    ConversationInitiationClientDataEvent,
    UserAudioChunkEvent,
    PongEvent,
    MultimodalMessageClientToOrchestratorEvent,
} from "./events";
import { WebSocketFactory, WebSocketInterface, DefaultWebSocketFactory } from "./interfaces/WebSocketInterface";
import { ConversationClient } from "./interfaces/ConversationClient";

/**
 * Why a conversation session ended, passed as the last argument of `session_ended`.
 *
 * `user` is an explicit `endSession()`. `agent` is the server closing the socket normally (code
 * 1000, 1001 or none), which is how a session ends when the agent ends the call. `error` is a
 * socket error, an abnormal close, or a failure to send audio; `closeCode` and `closeReason` are
 * set when the socket closed, and a connection lost without a close frame has code 1006.
 */
export type DisconnectionDetails =
    | { reason: "user" }
    | { reason: "agent"; closeCode: number; closeReason: string }
    | { reason: "error"; message: string; closeCode?: number; closeReason?: string };

const NORMAL_CLOSE_CODES: number[] = [1000, 1001, 1005];

/**
 * Conversational AI session for Node.js.
 *
 * Emits `session_ended` once per session with `(conversationId, closeCode, closeReason, details)`.
 * `closeCode` and `closeReason` are set when the server closed the socket, and `details` is the
 * session's {@link DisconnectionDetails}.
 *
 * BETA: This API is subject to change without regard to backwards compatibility.
 */
export class Conversation extends EventEmitter {
    private client: ElevenLabsClient;
    private agentId: string;
    private requiresAuth: boolean;
    private audioInterface: AudioInterface;
    private clientTools: ClientTools;
    private config: ConversationInitiationData;
    private webSocketFactory: WebSocketFactory;
    private conversationClient: ConversationClient;

    // Callback functions
    private callbackAgentResponse?: (response: string) => void;
    private callbackAgentResponseCorrection?: (original: string, corrected: string) => void;
    private callbackUserTranscript?: (transcript: string) => void;
    private callbackLatencyMeasurement?: (latencyMs: number) => void;
    private callbackMessageReceived?: (message: any) => void;

    // Internal state
    private ws?: WebSocketInterface;
    private shouldStop: boolean = false;
    private socketError?: Error;
    private conversationId?: string;
    private lastInterruptId: number = 0;
    private inputCallback?: (audio: Buffer) => void;

    constructor(options: {
        client?: ElevenLabsClient;
        conversationClient?: ConversationClient;
        webSocketFactory?: WebSocketFactory;
        agentId: string;
        requiresAuth: boolean;
        audioInterface: AudioInterface;
        config?: ConversationInitiationData;
        clientTools?: ClientTools;
        callbackAgentResponse?: (response: string) => void;
        callbackAgentResponseCorrection?: (original: string, corrected: string) => void;
        callbackUserTranscript?: (transcript: string) => void;
        callbackLatencyMeasurement?: (latencyMs: number) => void;
        callbackMessageReceived?: (message: any) => void;
    }) {
        super();

        this.client = options.client || new ElevenLabsClient();
        this.agentId = options.agentId;
        this.requiresAuth = options.requiresAuth;
        this.audioInterface = options.audioInterface;
        this.clientTools = options.clientTools || new ClientTools();
        this.config = options.config || { extraBody: {}, conversationConfigOverride: {}, dynamicVariables: {} };
        this.conversationClient = options.conversationClient || this.client;
        this.webSocketFactory = options.webSocketFactory || new DefaultWebSocketFactory();

        this.callbackAgentResponse = options.callbackAgentResponse;
        this.callbackAgentResponseCorrection = options.callbackAgentResponseCorrection;
        this.callbackUserTranscript = options.callbackUserTranscript;
        this.callbackLatencyMeasurement = options.callbackLatencyMeasurement;
        this.callbackMessageReceived = options.callbackMessageReceived;
    }

    /**
     * Starts the conversation session.
     *
     * Will run until `endSession` is called.
     */
    public async startSession(): Promise<void> {
        if (this.ws) {
            throw new Error("Session already started");
        }

        const rawWsUrl = this.requiresAuth ? this._getSignedUrl() : this._getWssUrl();
        const wsUrl = typeof rawWsUrl === "string" ? rawWsUrl : await rawWsUrl;

        return new Promise((resolve, reject) => {
            this.ws = this.webSocketFactory.create(wsUrl, {
                perMessageDeflate: false,
                maxPayload: 16 * 1024 * 1024, // 16MB max message size
            });

            this.ws.on("open", () => {
                this._onWebSocketOpen();
                resolve();
            });

            this.ws.on("message", (data: WebSocket.Data) => {
                this._onWebSocketMessage(data);
            });

            this.ws.on("error", (error: Error) => {
                this.socketError = error;
                this.emit("error", error);
                reject(error);
            });

            this.ws.on("close", (code: number, reason: Buffer) => {
                this._onWebSocketClose(code, reason);
            });
        });
    }

    /**
     * Ends the conversation session and cleans up resources.
     *
     * `session_ended` is emitted once per session, however many times this is called.
     */
    public endSession(): void {
        this._endSession({ reason: "user" });
    }

    private _endSession(details: DisconnectionDetails): void {
        const notify = !this.shouldStop;
        this.shouldStop = true;

        if (this.audioInterface) {
            this.audioInterface.stop();
        }

        if (this.ws) {
            this.ws.close();
            this.ws = undefined;
        }

        if (notify) {
            this.emit("session_ended", this.conversationId, undefined, undefined, details);
        }
    }

    /**
     * Send a text message from the user to the agent.
     *
     * @param text The text message to send to the agent
     */
    public sendUserMessage(text: string): void {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            throw new Error("Session not started or websocket not connected");
        }

        const event: UserMessageClientToOrchestratorEvent = {
            type: ClientToOrchestratorEvent.USER_MESSAGE,
            text,
        };

        this.ws.send(JSON.stringify(event));
    }

    /**
     * Register user activity to prevent session timeout.
     *
     * This sends a ping to the orchestrator to reset the timeout timer.
     */
    public registerUserActivity(): void {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            throw new Error("Session not started or websocket not connected");
        }

        const event: UserActivityClientToOrchestratorEvent = {
            type: ClientToOrchestratorEvent.USER_ACTIVITY,
        };

        this.ws.send(JSON.stringify(event));
    }

    /**
     * Send a multimodal message combining text and file references to the agent.
     *
     * At least one of `text`, `fileId`, or `fileIds` must be provided.
     *
     * @param options.text Optional text message to include
     * @param options.fileId @deprecated Use `fileIds`.
     * @param options.fileIds Optional ElevenLabs file IDs to include
     */
    public sendMultimodalMessage(options: {
        text?: string;
        /** @deprecated Use `fileIds`. */
        fileId?: string;
        fileIds?: string[];
    }): void {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            throw new Error("Session not started or websocket not connected");
        }

        const fileIds = options.fileIds?.length ? options.fileIds : options.fileId ? [options.fileId] : [];
        if (!options.text && fileIds.length === 0) {
            throw new Error("At least one of text, fileId, or fileIds must be provided");
        }

        const files = fileIds.map((file_id) => ({ type: "file_input" as const, file_id }));
        const event: MultimodalMessageClientToOrchestratorEvent = {
            type: ClientToOrchestratorEvent.MULTIMODAL_MESSAGE,
            ...(options.text && { text: { type: ClientToOrchestratorEvent.USER_MESSAGE, text: options.text } }),
            ...(files.length && { file: files[0], files }),
        };

        this.ws.send(JSON.stringify(event));
    }

    /**
     * Send a contextual update to the conversation.
     *
     * Contextual updates are non-interrupting content that is sent to the server
     * to update the conversation state without directly prompting the agent.
     *
     * @param text The contextual information to send to the conversation
     */
    public sendContextualUpdate(text: string): void {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            throw new Error("Session not started or websocket not connected");
        }

        const event: ContextualUpdateClientToOrchestratorEvent = {
            type: ClientToOrchestratorEvent.CONTEXTUAL_UPDATE,
            text,
        };

        this.ws.send(JSON.stringify(event));
    }

    /**
     * Get the conversation ID if available.
     *
     * @returns The conversation ID or undefined if not yet available
     */
    public getConversationId(): string | undefined {
        return this.conversationId;
    }

    /**
     * Check if the session is currently active.
     *
     * @returns True if the session is active
     */
    public isSessionActive(): boolean {
        return !!this.ws && this.ws.readyState === WebSocket.OPEN && !this.shouldStop;
    }

    private _onWebSocketOpen(): void {
        // Send conversation initiation data
        const initEvent: ConversationInitiationClientDataEvent = {
            type: ClientToOrchestratorEvent.CONVERSATION_INITIATION_CLIENT_DATA,
            custom_llm_extra_body: this.config.extraBody,
            conversation_config_override: this.config.conversationConfigOverride,
            dynamic_variables: this.config.dynamicVariables,
            environment: this.config.environment,
            user_id: this.config.userId,
            branch_id: this.config.branchId,
            starting_workflow_node_id: this.config.startingWorkflowNodeId,
            procedure_ids: this.config.procedureIds,
            start_procedure_ids: this.config.startProcedureIds,
            source_info: {
                source: "node_js_sdk",
                version: SDK_VERSION,
            },
        };

        this.ws!.send(JSON.stringify(initEvent));

        // Set up audio input callback
        this.inputCallback = (audio: Buffer) => {
            if (this.shouldStop || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
                return;
            }

            try {
                const audioEvent: UserAudioChunkEvent = {
                    user_audio_chunk: audio.toString("base64"),
                };
                this.ws!.send(JSON.stringify(audioEvent));
            } catch (error) {
                console.error("Error sending user audio chunk:", error);
                this._endSession({
                    reason: "error",
                    message: error instanceof Error ? error.message : String(error),
                });
            }
        };

        // Start audio interface
        this.audioInterface.start(this.inputCallback);
        this.emit("session_started");
    }

    private _onWebSocketMessage(data: WebSocket.Data): void {
        if (this.shouldStop) {
            return;
        }

        try {
            const message = JSON.parse(data.toString());
            this._handleMessage(message);
        } catch (error) {
            console.error("Error parsing WebSocket message:", error);
        }
    }

    private _onWebSocketClose(code: number, reason: Buffer): void {
        if (this.shouldStop) {
            return;
        }
        this.shouldStop = true;
        const closeReason = reason.toString();
        const details: DisconnectionDetails =
            NORMAL_CLOSE_CODES.includes(code) && !this.socketError
                ? { reason: "agent", closeCode: code, closeReason }
                : {
                      reason: "error",
                      message: this.socketError?.message ?? `WebSocket closed with code ${code}`,
                      closeCode: code,
                      closeReason,
                  };
        this.emit("session_ended", this.conversationId, code, closeReason, details);
    }

    private _handleMessage(message: any): void {
        const messageType = message.type;

        switch (messageType) {
            case "conversation_initiation_metadata":
                const event = message.conversation_initiation_metadata_event;
                if (!this.conversationId) {
                    this.conversationId = event.conversation_id;
                    this.emit("conversation_started", this.conversationId);
                }
                break;

            case "audio":
                const audioEvent = message.audio_event;
                if (parseInt(audioEvent.event_id) <= this.lastInterruptId) {
                    return;
                }
                const audio = Buffer.from(audioEvent.audio_base_64, "base64");
                this.audioInterface.output(audio);
                break;

            case "agent_response":
                if (this.callbackAgentResponse) {
                    const responseEvent = message.agent_response_event;
                    this.callbackAgentResponse(responseEvent.agent_response.trim());
                }
                break;

            case "agent_response_correction":
                if (this.callbackAgentResponseCorrection) {
                    const correctionEvent = message.agent_response_correction_event;
                    this.callbackAgentResponseCorrection(
                        correctionEvent.original_agent_response.trim(),
                        correctionEvent.corrected_agent_response.trim(),
                    );
                }
                break;

            case "user_transcript":
                if (this.callbackUserTranscript) {
                    const transcriptEvent = message.user_transcription_event;
                    this.callbackUserTranscript(transcriptEvent.user_transcript.trim());
                }
                break;

            case "interruption":
                const interruptionEvent = message.interruption_event;
                this.lastInterruptId = parseInt(interruptionEvent.event_id);
                this.audioInterface.interrupt();
                break;

            case "ping":
                const pingEvent = message.ping_event;
                const pongEvent: PongEvent = {
                    type: ClientToOrchestratorEvent.PONG,
                    event_id: pingEvent.event_id,
                };
                this.ws!.send(JSON.stringify(pongEvent));

                if (this.callbackLatencyMeasurement && pingEvent.ping_ms) {
                    this.callbackLatencyMeasurement(parseInt(pingEvent.ping_ms));
                }
                break;

            case "client_tool_call":
                const toolCall = message.client_tool_call;
                const toolName = toolCall.tool_name;
                const parameters = {
                    tool_call_id: toolCall.tool_call_id,
                    ...toolCall.parameters,
                };

                this.clientTools.executeToolAsync(toolName, parameters, (response) => {
                    if (!this.shouldStop && this.ws && this.ws.readyState === WebSocket.OPEN) {
                        this.ws.send(JSON.stringify(response));
                    }
                });
                break;

            default:
                // Ignore unknown message types
                break;
        }

        if (this.callbackMessageReceived) {
            this.callbackMessageReceived(message);
        }
    }

    private _isPromiseLike<T>(value: T | PromiseLike<T> | undefined): value is PromiseLike<T> {
        return (
            (typeof value === "object" || typeof value === "function") &&
            value !== null &&
            "then" in value &&
            typeof (value as PromiseLike<T>).then === "function"
        );
    }

    private _resolveSupplier<T>(supplier: core.Supplier<T> | undefined): T | Promise<T> | undefined {
        if (typeof supplier === "function") {
            return (supplier as () => T | Promise<T>)();
        }
        return supplier;
    }

    private _buildWssUrl(baseUrl: string): string {
        const baseWsUrl = baseUrl
            .replace(/\/+$/, "")
            .replace(/^https?:\/\//i, (match: string) => (match.toLowerCase() === "https://" ? "wss://" : "ws://"));
        return `${baseWsUrl}/v1/convai/conversation?agent_id=${this.agentId}&source=node_js_sdk&version=${SDK_VERSION}`;
    }

    private _getWssUrl(): string | Promise<string> {
        const clientOptions = (this.client as unknown as { _options?: ElevenLabsClient.Options })._options;

        const baseUrl = this._resolveSupplier(clientOptions?.baseUrl);
        if (this._isPromiseLike(baseUrl)) {
            return baseUrl.then(async (resolvedBaseUrl) => {
                const resolved =
                    resolvedBaseUrl ??
                    (await core.Supplier.get(clientOptions?.environment)) ??
                    ElevenLabsEnvironment.Production;
                return this._buildWssUrl(resolved);
            });
        }
        if (baseUrl !== undefined) {
            return this._buildWssUrl(baseUrl);
        }

        const environment = this._resolveSupplier(clientOptions?.environment);
        if (this._isPromiseLike(environment)) {
            return environment.then((resolvedEnvironment) =>
                this._buildWssUrl(resolvedEnvironment ?? ElevenLabsEnvironment.Production),
            );
        }

        return this._buildWssUrl(environment ?? ElevenLabsEnvironment.Production);
    }

    private async _getSignedUrl(): Promise<string> {
        const response = await this.conversationClient.conversationalAi.conversations.getSignedUrl({
            agentId: this.agentId,
        });
        const signedUrl = response.signedUrl;
        const separator = signedUrl.includes("?") ? "&" : "?";
        return `${signedUrl}${separator}source=node_js_sdk&version=${SDK_VERSION}`;
    }
}
