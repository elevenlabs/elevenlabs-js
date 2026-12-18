import {
  CloseEvent,
  ErrorEvent,
  ReconnectingWebSocket,
} from '../../../../websocket/reconnecting-websocket';
import {
  SendTranslateStreamMessage,
  sendTranslateStreamMessageRequest,
} from '../../v1TranslationRealtime/types/SendTranslateStreamMessage';
import {
  ReceiveTranslateStreamMessage,
  receiveTranslateStreamMessage,
} from '../../v1TranslationRealtime/types/ReceiveTranslateStreamMessage';
import { TranslationRealtimeInputFormat } from '../../v1TranslationRealtime/types/TranslationRealtimeInputFormat';
import { TranslationRealtimeOutputFormat } from '../../v1TranslationRealtime/types/TranslationRealtimeOutputFormat';
import { TranslationRealtimeTtsModelId } from '../../v1TranslationRealtime/types/TranslationRealtimeTtsModelId';
import { TranslationRealtimeSttModelId } from '../../v1TranslationRealtime/types/TranslationRealtimeSttModelId';
import { TranslationRealtimeApplyTextNormalization } from '../../v1TranslationRealtime/types/TranslationRealtimeApplyTextNormalization';
import { TranslationRealtimeEagerness } from '../../v1TranslationRealtime/types/TranslationRealtimeEagerness';

export declare namespace TranslationSocket {
  export interface Args {
    socket: ReconnectingWebSocket;
    validateResponses?: boolean;
  }

  export interface ConnectArgs {
    authorization?: string;
    targetLanguage: string;
    sourceLanguage?: string;
    voiceId: string;
    inputFormat?: TranslationRealtimeInputFormat;
    outputFormat?: TranslationRealtimeOutputFormat;
    ttsModelId?: TranslationRealtimeTtsModelId;
    sttModelId?: TranslationRealtimeSttModelId;
    applyTextNormalization?: TranslationRealtimeApplyTextNormalization;
    pronunciationDictionaryLocators?: string[];
    eagerness?: TranslationRealtimeEagerness;
    clientSessionId?: string;
    enableLogging?: boolean;
    protocols?: string | string[];
    queryParams?: Record<string, unknown>;
    headers?: Record<string, string>;
    debug?: boolean;
    reconnectAttempts?: number;
    connectionTimeoutInSeconds?: number;
    abortSignal?: AbortSignal;
    shouldReconnect?: (event: CloseEvent) => boolean;
  }

  export type Response = ReceiveTranslateStreamMessage;

  type EventHandlers = {
    open?: () => void;
    message?: (message: Response) => void;
    close?: (event: CloseEvent) => void;
    error?: (error: Error) => void;
  };
}

export class TranslationSocket {
  public readonly socket: ReconnectingWebSocket;
  private readonly validateResponses: boolean;
  protected readonly eventHandlers: TranslationSocket.EventHandlers = {};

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
      ? receiveTranslateStreamMessage.parse(raw, {
          unrecognizedObjectKeys: 'passthrough',
          allowUnrecognizedUnionMembers: true,
          allowUnrecognizedEnumValues: true,
          omitUndefined: true,
        })
      : undefined;
    if (parsed === undefined) {
      this.eventHandlers.message?.(raw as TranslationSocket.Response);
      return;
    }
    if (!parsed.ok) {
      this.eventHandlers.error?.(new Error('Received unknown message type'));
      return;
    }
    this.eventHandlers.message?.(parsed.value as TranslationSocket.Response);
  };

  private handleClose = (event: CloseEvent): void => {
    this.eventHandlers.close?.(event);
  };

  private handleError = (event: ErrorEvent): void => {
    this.eventHandlers.error?.(new Error(event.message));
  };

  constructor(args: TranslationSocket.Args) {
    this.socket = args.socket;
    this.validateResponses = args.validateResponses ?? true;
    this.attach();
  }

  get readyState(): ReconnectingWebSocket.ReadyState {
    return this.socket.readyState;
  }

  public on<T extends keyof TranslationSocket.EventHandlers>(
    event: T,
    callback: TranslationSocket.EventHandlers[T],
  ): void {
    this.eventHandlers[event] = callback;
  }

  public off<T extends keyof TranslationSocket.EventHandlers>(
    event: T,
    callback: TranslationSocket.EventHandlers[T],
  ): void {
    if (this.eventHandlers[event] === callback) {
      delete this.eventHandlers[event];
    }
  }

  public sendPublish(message: SendTranslateStreamMessage): void {
    this.assertSocketIsOpen();
    this.socket.send(
      JSON.stringify(
        sendTranslateStreamMessageRequest.jsonOrThrow(message, {
          unrecognizedObjectKeys: 'passthrough',
          allowUnrecognizedUnionMembers: true,
          allowUnrecognizedEnumValues: true,
          omitUndefined: true,
        }),
      ),
    );
  }

  public connect(): TranslationSocket {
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
