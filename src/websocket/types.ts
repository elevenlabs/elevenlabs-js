/**
 * Connection state for a WebSocket channel.
 * The state machine cycles DISCONNECTED → CONNECTING → CONNECTED on connect(),
 * and CONNECTED → DISCONNECTED on disconnect() or a server-initiated close.
 */
export enum WebSocketState {
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
}

/** Wire-state-transition payload. `url` is the sanitized display form (scheme+host+path) — safe to log. */
export interface WebSocketStateChange {
  url: string;
  from: WebSocketState;
  to: WebSocketState;
}

export interface WebSocketMessageHandle {
  close(): void;
}

export interface WebSocketEventHandle {
  close(): void;
}

/** Connection lifecycle event payload (onConnecting/onConnected/onDisconnected). `url` is the sanitized display form — safe to log. */
export interface WebSocketConnectionEvent {
  url: string;
}

/**
 * Wire-level error payload. All fields are sanitized — safe to log. `cause`
 * is a shape-preserving copy of the underlying library error/event with URL
 * patterns scrubbed and back-references to the socket dropped.
 */
export interface WebSocketError {
  url: string;
  message: string;
  cause?: unknown;
}

/**
 * SDK-root WebSocket surface, accessed via `sdk.websockets`. Every method
 * relates to opening, transitioning, or closing a connection. Callbacks
 * receive payloads carrying `{ url, ... }` so subscribers can discriminate
 * by wire when the SDK has more than one open at once.
 */
export interface WebSocketLifecycle {
  onError(cb: (e: WebSocketError) => void): WebSocketEventHandle;
  onStateChange(cb: (c: WebSocketStateChange) => void): WebSocketEventHandle;
  onConnecting(cb: (e: WebSocketConnectionEvent) => void): WebSocketEventHandle;
  onConnected(cb: (e: WebSocketConnectionEvent) => void): WebSocketEventHandle;
  onDisconnected(cb: (e: WebSocketConnectionEvent) => void): WebSocketEventHandle;
  disconnectAll(): Promise<void>;
}

/**
 * Payload types accepted by WebSocket channel send().
 * Binary inputs (ArrayBuffer, typed arrays, Blob) are sent as-is.
 * Object and array inputs are JSON.stringify-ed before send.
 */
export type WebSocketSendPayload =
  | string
  | ArrayBuffer
  | ArrayBufferView
  | Blob
  | Record<string, unknown>
  | unknown[];

/**
 * Payload types delivered to onMessage() callbacks.
 * Text frames arrive as string; binary frames arrive as ArrayBuffer
 * (the channel sets socket.binaryType='arraybuffer' for cross-platform
 * consistency between Node `ws` and browser WebSocket).
 * Frames are dispatched as-is — no automatic JSON parsing.
 */
export type WebSocketReceivePayload = string | ArrayBuffer;
