export * as SpeechEngine from "./namespace";

export { SpeechEngineSession } from "./SpeechEngineSession";
export { SpeechEngineServer, type SpeechEngineServerOptions } from "./SpeechEngineServer";
export { SpeechEngineResource } from "./SpeechEngineResource";
export { SpeechEngineAttachment } from "./SpeechEngineAttachment";
export { SpeechEngineClientWrapper } from "./SpeechEngineClientWrapper";
export {
    SpeechEngineConfigError,
    UpstreamAuth,
    verifySpeechEngineSignature,
    UPSTREAM_AUTH_ENV,
    WS_URL_ENV,
    type AuthScheme,
} from "./upstreamAuth";
export type {
    TranscriptMessage,
    InitMessage,
    UserTranscriptMessage,
    PingMessage,
    CloseMessage,
    ErrorMessage,
    IncomingMessage,
    AgentResponseMessage,
    PongMessage,
    OutgoingMessage,
    SpeechEngineEventMap,
    SpeechEngineEventName,
    SpeechEngineCallbacks,
    WebSocketLike,
} from "./types";
