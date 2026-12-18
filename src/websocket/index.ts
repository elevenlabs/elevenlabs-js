export type {
  WebSocketState,
  WebSocketStateChange,
  WebSocketMessageHandle,
  WebSocketEventHandle,
  WebSocketConnectionEvent,
  WebSocketError,
  WebSocketLifecycle,
} from './types';
import type * as reconnectingWebsocketModule from './reconnecting-websocket';
export type { CloseEvent, ErrorEvent } from './reconnecting-websocket';
export type ReconnectingWebSocket = typeof reconnectingWebsocketModule.ReconnectingWebSocket;
