import {
  CloseEvent,
  ErrorEvent,
  ReconnectingWebSocket,
} from '../../../../websocket/reconnecting-websocket';
import {
  SendMessage,
  sendMessageRequest,
} from '../../v1TextToSpeechVoiceIdStreamInput/types/SendMessage';
import {
  ReceiveMessage,
  receiveMessage,
} from '../../v1TextToSpeechVoiceIdStreamInput/types/ReceiveMessage';
import { TextToSpeechRealtimeApplyTextNormalization } from '../../v1TextToSpeechVoiceIdStreamInput/types/TextToSpeechRealtimeApplyTextNormalization';

export declare namespace TextToSpeechSocket {
  export interface Args {
    socket: ReconnectingWebSocket;
    validateResponses?: boolean;
  }

  export interface ConnectArgs {
    voiceId: string;
    authorization?: string;
    singleUseToken?: string;
    modelId?: string;
    languageCode?: string;
    enableLogging?: boolean;
    outputFormat?: string;
    inactivityTimeout?: number;
    syncAlignment?: boolean;
    autoMode?: boolean;
    applyTextNormalization?: TextToSpeechRealtimeApplyTextNormalization;
    seed?: number;
    enableSsmlParsing?: boolean;
    protocols?: string | string[];
    queryParams?: Record<string, unknown>;
    headers?: Record<string, string>;
    debug?: boolean;
    reconnectAttempts?: number;
    connectionTimeoutInSeconds?: number;
    abortSignal?: AbortSignal;
    shouldReconnect?: (event: CloseEvent) => boolean;
  }

  export type Response = ReceiveMessage;

  type EventHandlers = {
    open?: () => void;
    message?: (message: Response) => void;
    close?: (event: CloseEvent) => void;
    error?: (error: Error) => void;
  };
}

export class TextToSpeechSocket {
  public readonly socket: ReconnectingWebSocket;
  private readonly validateResponses: boolean;
  protected readonly eventHandlers: TextToSpeechSocket.EventHandlers = {};

  private handleOpen = (): void => {
    this.eventHandlers.open?.();
  };

  private handleMessage = (event: MessageEvent): void => {
    if (typeof event.data !== 'string') {
      this.eventHandlers.error?.(new Error('Received unexpected binary frame'));
      return;
    }
    let raw: unknown;
    try {
      raw = JSON.parse(event.data);
    } catch (error) {
      this.eventHandlers.error?.(error instanceof Error ? error : new Error(String(error)));
      return;
    }
    const parsed = this.validateResponses
      ? receiveMessage.parse(raw, {
          unrecognizedObjectKeys: 'passthrough',
          allowUnrecognizedUnionMembers: true,
          allowUnrecognizedEnumValues: true,
          omitUndefined: true,
        })
      : undefined;
    if (parsed === undefined) {
      this.eventHandlers.message?.(raw as TextToSpeechSocket.Response);
      return;
    }
    if (!parsed.ok) {
      this.eventHandlers.error?.(new Error('Received unknown message type'));
      return;
    }
    this.eventHandlers.message?.(parsed.value as TextToSpeechSocket.Response);
  };

  private handleClose = (event: CloseEvent): void => {
    this.eventHandlers.close?.(event);
  };

  private handleError = (event: ErrorEvent): void => {
    this.eventHandlers.error?.(new Error(event.message));
  };

  constructor(args: TextToSpeechSocket.Args) {
    this.socket = args.socket;
    this.validateResponses = args.validateResponses ?? true;
    this.attach();
  }

  get readyState(): ReconnectingWebSocket.ReadyState {
    return this.socket.readyState;
  }

  public on<T extends keyof TextToSpeechSocket.EventHandlers>(
    event: T,
    callback: TextToSpeechSocket.EventHandlers[T],
  ): void {
    this.eventHandlers[event] = callback;
  }

  public off<T extends keyof TextToSpeechSocket.EventHandlers>(
    event: T,
    callback: TextToSpeechSocket.EventHandlers[T],
  ): void {
    if (this.eventHandlers[event] === callback) {
      delete this.eventHandlers[event];
    }
  }

  public sendPublish(message: SendMessage): void {
    this.assertSocketIsOpen();
    this.socket.send(
      JSON.stringify(
        sendMessageRequest.jsonOrThrow(message, {
          unrecognizedObjectKeys: 'passthrough',
          allowUnrecognizedUnionMembers: true,
          allowUnrecognizedEnumValues: true,
          omitUndefined: true,
        }),
      ),
    );
  }

  public connect(): TextToSpeechSocket {
    this.socket.reconnect();
    this.attach();
    return this;
  }

  public close(): void {
    this.socket.close();
    this.handleClose({ code: 1000 } as CloseEvent);
    this.detach();
  }

  public async waitForOpen(): Promise<ReconnectingWebSocket> {
    await this.socket.waitForOpen();
    return this.socket;
  }

  public async waitForFlush(): Promise<void> {
    return this.socket.waitForFlush();
  }

  private attach(): void {
    this.detach();
    this.socket.addEventListener('open', this.handleOpen);
    this.socket.addEventListener('message', this.handleMessage);
    this.socket.addEventListener('close', this.handleClose);
    this.socket.addEventListener('error', this.handleError);
  }

  private detach(): void {
    this.socket.removeEventListener('open', this.handleOpen);
    this.socket.removeEventListener('message', this.handleMessage);
    this.socket.removeEventListener('close', this.handleClose);
    this.socket.removeEventListener('error', this.handleError);
  }

  private assertSocketIsOpen(): void {
    if (this.readyState !== ReconnectingWebSocket.ReadyState.OPEN) {
      throw new Error('Socket is not open');
    }
  }
}
