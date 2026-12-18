/**
 * One socket per connect() — no shared transport. Presents the standard WebSocket member surface
 * plus reconnection: backoff with a jittered base delay, capped and bounded by maxRetries; sends
 * issued while closed are queued and flushed on open.
 */
import WebSocket from 'isomorphic-ws';

export class Event {
  public target: any;
  public type: string;

  constructor(type: string, target: any) {
    this.target = target;
    this.type = type;
  }
}

export class ErrorEvent extends Event {
  public message: string;
  public error: Error;

  constructor(error: Error, target: any) {
    super('error', target);
    this.message = error.message;
    this.error = error;
  }
}

export class CloseEvent extends Event {
  public code: number;
  public reason: string;
  public wasClean = true;

  constructor(code = 1000, reason = '', target: any) {
    super('close', target);
    this.code = code;
    this.reason = reason;
  }
}

export interface WebSocketEventMap {
  close: CloseEvent;
  error: ErrorEvent;
  message: MessageEvent;
  open: Event;
}

export interface WebSocketEventListenerMap {
  close: (event: CloseEvent) => void;
  error: (event: ErrorEvent) => void;
  message: (event: MessageEvent) => void;
  open: (event: Event) => void;
}

export function mergeHeaders(
  ...headersArray: (Record<string, unknown> | null | undefined)[]
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, value] of headersArray
    .filter((headers): headers is Record<string, unknown> => headers != null)
    .flatMap((headers) => Object.entries(headers))) {
    const insensitiveKey = key.toLowerCase();
    if (value != null) {
      result[insensitiveKey] = value;
    } else if (insensitiveKey in result) {
      delete result[insensitiveKey];
    }
  }

  return result;
}

export function mergeOnlyDefinedHeaders(
  ...headersArray: (Record<string, unknown> | null | undefined)[]
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, value] of headersArray
    .filter((headers): headers is Record<string, unknown> => headers != null)
    .flatMap((headers) => Object.entries(headers))) {
    const insensitiveKey = key.toLowerCase();
    if (value != null) {
      result[insensitiveKey] = value;
    }
  }

  return result;
}

// Library errors embed the full URL (Node `ws`: "Invalid URL: <url>"), which can carry credentials.
function redactUrlsInText(text: string): string {
  return text.replace(/wss?:\/\/\S+|https?:\/\/\S+/gi, '[redacted-url]');
}

// Drops userinfo and query, both of which can carry credentials.
function sanitizeUrlForDisplay(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
  } catch {
    return '[invalid-url]';
  }
}

export namespace ReconnectingWebSocket {
  export interface Args {
    url: UrlProvider;
    protocols?: string | string[];
    queryParameters?: Record<string, unknown>;
    headers?: HeadersProvider;
    options?: Options;
    abortSignal?: AbortSignal;
  }

  export type Options = {
    maxReconnectionDelay?: number;
    minReconnectionDelay?: number;
    reconnectionDelayGrowFactor?: number;
    connectionTimeout?: number;
    maxRetries?: number;
    maxEnqueuedMessages?: number;
    minUptime?: number;
    debug?: boolean;
    shouldReconnect?: (event: CloseEvent) => boolean;
  };

  export type UrlProvider = string | (() => string) | (() => Promise<string>);

  /** A function is called before every connection attempt, so each reconnect resolves fresh credentials. */
  export type HeadersProvider = Record<string, unknown> | (() => Promise<Record<string, unknown>>);

  export type Message = string | ArrayBuffer | Blob | ArrayBufferView;

  export type ListenersMap = {
    error: Array<WebSocketEventListenerMap['error']>;
    message: Array<WebSocketEventListenerMap['message']>;
    open: Array<WebSocketEventListenerMap['open']>;
    close: Array<WebSocketEventListenerMap['close']>;
  };
}

const NORMAL_CLOSURE_CODE = 1000;
const CONNECTION_TIMEOUT_REASON = 'timeout';

const defaultShouldReconnect = (event: CloseEvent): boolean => event.code !== NORMAL_CLOSURE_CODE;

const DEFAULT_OPTIONS = {
  maxReconnectionDelay: 10000,
  minReconnectionDelay: 1000 + Math.random() * 4000,
  reconnectionDelayGrowFactor: 1.3,
  connectionTimeout: 4000,
  maxRetries: Infinity,
  maxEnqueuedMessages: Infinity,
  minUptime: 5000,
  debug: false,
  shouldReconnect: defaultShouldReconnect,
};

/**
 * Serializes handshake query parameters the way the REST client does: an array repeats its key
 * (`k=a&k=b`), an object expands to bracketed keys (`k[sub]=v`), and null or undefined is dropped.
 */
function buildQueryString(queryParameters: Record<string, unknown> | undefined): string {
  return Object.entries(queryParameters ?? {})
    .flatMap(([key, value]) => queryStringParts(key, value))
    .join('&');
}

function queryStringParts(key: string, value: unknown): string[] {
  if (value === undefined || value === null) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => queryStringParts(key, item));
  }
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([nested, nestedValue]) =>
      queryStringParts(`${key}[${nested}]`, nestedValue),
    );
  }
  return [`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`];
}

export class ReconnectingWebSocket {
  public static readonly CONNECTING = 0;
  public static readonly OPEN = 1;
  public static readonly CLOSING = 2;
  public static readonly CLOSED = 3;

  public readonly CONNECTING: typeof ReconnectingWebSocket.CONNECTING =
    ReconnectingWebSocket.CONNECTING;
  public readonly OPEN: typeof ReconnectingWebSocket.OPEN = ReconnectingWebSocket.OPEN;
  public readonly CLOSING: typeof ReconnectingWebSocket.CLOSING = ReconnectingWebSocket.CLOSING;
  public readonly CLOSED: typeof ReconnectingWebSocket.CLOSED = ReconnectingWebSocket.CLOSED;

  public onclose: ((event: CloseEvent) => void) | null = null;
  public onerror: ((event: ErrorEvent) => void) | null = null;
  public onmessage: ((event: MessageEvent) => void) | null = null;
  public onopen: ((event: Event) => void) | null = null;

  private readonly args: ReconnectingWebSocket.Args;
  private readonly options: Required<ReconnectingWebSocket.Options>;
  private readonly listeners: ReconnectingWebSocket.ListenersMap = {
    error: [],
    message: [],
    open: [],
    close: [],
  };

  private socket: WebSocket | null = null;
  private binaryTypeValue: BinaryType = 'arraybuffer';
  private resolvedUrl = '';
  private retries = 0;
  private queue: ReconnectingWebSocket.Message[] = [];
  private closedByCaller = false;
  private retriesExhausted = false;
  private connectTimer: ReturnType<typeof setTimeout> | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private uptimeTimer: ReturnType<typeof setTimeout> | null = null;
  private openWaiters: { resolve: () => void; reject: (err: Error) => void }[] = [];
  private openAttempt = 0;

  constructor(args: ReconnectingWebSocket.Args) {
    this.args = args;
    const provided = Object.fromEntries(
      Object.entries(args.options ?? {}).filter(([, value]) => value !== undefined),
    );
    this.options = { ...DEFAULT_OPTIONS, ...provided };

    args.abortSignal?.addEventListener('abort', () => this.close());

    void this.open();
  }

  get binaryType(): BinaryType {
    return this.socket ? (this.socket.binaryType as BinaryType) : this.binaryTypeValue;
  }

  set binaryType(value: BinaryType) {
    this.binaryTypeValue = value;
    const socket = this.socket;
    if (socket) {
      socket.binaryType = value as typeof socket.binaryType;
    }
  }

  get retryCount(): number {
    return Math.max(0, this.retries - 1);
  }

  get bufferedAmount(): number {
    const queued = this.queue.reduce((total, message) => total + byteLength(message), 0);
    return queued + (this.socket?.bufferedAmount ?? 0);
  }

  get extensions(): string {
    return this.socket?.extensions ?? '';
  }

  get protocol(): string {
    return this.socket?.protocol ?? '';
  }

  get readyState(): ReconnectingWebSocket.ReadyState {
    if (this.socket) {
      return this.socket.readyState as ReconnectingWebSocket.ReadyState;
    }
    return this.closedByCaller
      ? ReconnectingWebSocket.ReadyState.CLOSED
      : ReconnectingWebSocket.ReadyState.CONNECTING;
  }

  /** Empty before the first connect, matching Fern. Query and userinfo are dropped. */
  get url(): string {
    return this.resolvedUrl ? sanitizeUrlForDisplay(this.resolvedUrl) : '';
  }

  /** Idempotent; cancels a queued reconnect. */
  public close(code = 1000, reason?: string): void {
    this.closedByCaller = true;
    this.clearTimers();
    this.rejectOpenWaiters(new Error('Connection closed'));
    if (this.socket) {
      this.socket.close(code, reason);
    }
  }

  /** Forces a reconnect, resetting the retry counter. Re-enables reconnection after close(). */
  public reconnect(code = 1000, reason?: string): void {
    this.closedByCaller = false;
    this.retriesExhausted = false;
    this.retries = 0;
    this.clearTimers();
    if (this.socket) {
      this.detach(this.socket);
      this.socket.close(code, reason);
      this.socket = null;
    }
    void this.open();
  }

  /** Queues when not open; flushes in order on the next open, bounded by maxEnqueuedMessages. */
  public send(data: ReconnectingWebSocket.Message): void {
    if (this.socket && this.socket.readyState === ReconnectingWebSocket.OPEN) {
      this.socket.send(data as ArrayBuffer);
      return;
    }
    if (this.queue.length < this.options.maxEnqueuedMessages) {
      this.queue.push(data);
    }
  }

  public addEventListener<T extends keyof WebSocketEventListenerMap>(
    type: T,
    listener: WebSocketEventListenerMap[T],
  ): void {
    (this.listeners[type] as WebSocketEventListenerMap[T][]).push(listener);
  }

  public removeEventListener<T extends keyof WebSocketEventListenerMap>(
    type: T,
    listener: WebSocketEventListenerMap[T],
  ): void {
    const store = this.listeners[type] as WebSocketEventListenerMap[T][];
    const index = store.indexOf(listener);
    if (index >= 0) {
      store.splice(index, 1);
    }
  }

  public hasEventListener<T extends keyof WebSocketEventListenerMap>(
    type: T,
    listener: WebSocketEventListenerMap[T],
  ): boolean {
    return (this.listeners[type] as WebSocketEventListenerMap[T][]).includes(listener);
  }

  public dispatchEvent(event: Event): boolean {
    const type = event.type as keyof WebSocketEventListenerMap;
    const handler = this[`on${type}` as 'onopen' | 'onclose' | 'onerror' | 'onmessage'];
    if (handler) {
      (handler as (event: unknown) => void)(event);
    }
    for (const listener of [...this.listeners[type]]) {
      (listener as (event: unknown) => void)(event);
    }
    return true;
  }

  /** Resolves once the socket is open. Rejects if it closes first or retries are exhausted. */
  public waitForOpen(): Promise<void> {
    if (this.socket?.readyState === ReconnectingWebSocket.OPEN) {
      return Promise.resolve();
    }
    return new Promise<void>((resolve, reject) => {
      this.openWaiters.push({ resolve, reject });
    });
  }

  /** Additive to Fern: send() stays fire-and-forget, so backpressure is awaited here. */
  public async waitForFlush(): Promise<void> {
    while (this.queue.length > 0 || (this.socket?.bufferedAmount ?? 0) > 0) {
      if (this.closedByCaller) {
        throw new Error('Connection closed before flush completed');
      }
      if (this.retriesExhausted) {
        throw new Error('WebSocket reconnection attempts exhausted before flush completed');
      }
      await new Promise((resolve) => setTimeout(resolve, 4));
    }
  }

  private async open(): Promise<void> {
    if (this.closedByCaller) {
      return;
    }

    let url: string;
    try {
      url = await this.buildUrl();
    } catch (err) {
      this.fireError(err);
      return;
    }

    this.resolvedUrl = url;
    this.retries++;

    const provider = this.args.headers;
    let headers: Record<string, unknown> | undefined;
    if (typeof provider === 'function') {
      const attempt = ++this.openAttempt;
      const isSuperseded = (): boolean => this.closedByCaller || attempt !== this.openAttempt;
      try {
        headers = await provider();
      } catch (err) {
        if (isSuperseded()) {
          return;
        }
        this.fireError(err);
        this.scheduleRetry();
        return;
      }
      if (isSuperseded()) {
        return;
      }
    } else {
      headers = provider;
    }

    let socket: WebSocket;
    try {
      socket = new WebSocket(url, this.args.protocols as string[] | undefined, {
        headers: headers as Record<string, string> | undefined,
      });
    } catch (err) {
      this.fireError(err);
      this.scheduleRetry();
      return;
    }

    this.socket = socket;
    socket.binaryType = this.binaryTypeValue as typeof socket.binaryType;
    this.attach(socket);

    this.connectTimer = setTimeout(() => {
      this.debug('connection timeout');
      this.detach(socket);
      socket.close(NORMAL_CLOSURE_CODE, CONNECTION_TIMEOUT_REASON);
      this.socket = null;
      this.scheduleRetry();
    }, this.options.connectionTimeout);
  }

  private attach(socket: WebSocket): void {
    // `errored` marks a connection failure (an error before the socket ever opened); an error on an
    // open socket is an ordinary close and goes through the caller's policy.
    let errored = false;
    let opened = false;
    socket.onopen = (): void => {
      opened = true;
      this.clearTimers();
      // retries is a lifetime budget until the connection proves stable for minUptime — only then
      // does it refill (matches Fern's debounced accept-open).
      this.uptimeTimer = setTimeout(() => {
        this.retries = 0;
      }, this.options.minUptime);
      this.debug('open');
      this.flushQueue(socket);
      this.dispatchEvent(new Event('open', this));
      this.resolveOpenWaiters();
    };

    socket.onmessage = (event: WebSocket.MessageEvent): void => {
      this.emitMessage(event);
    };

    socket.onerror = (event: WebSocket.ErrorEvent): void => {
      errored = errored || !opened;
      this.fireError(event);
    };

    socket.onclose = (event: WebSocket.CloseEvent): void => {
      this.clearTimers();
      this.socket = null;
      const closeEvent = new CloseEvent(event?.code, event?.reason, this);
      const reconnectable = !this.closedByCaller && this.isReconnectableClose(closeEvent, errored);
      this.dispatchEvent(closeEvent);
      if (this.closedByCaller || !reconnectable) {
        this.rejectOpenWaiters(new Error('Connection closed'));
        return;
      }
      this.scheduleRetry();
    };
  }

  // A close that follows an error is a connection failure, never consulted against the policy.
  private isReconnectableClose(event: CloseEvent, errored: boolean): boolean {
    const policy = errored ? defaultShouldReconnect : this.options.shouldReconnect;
    try {
      return policy(event);
    } catch (err) {
      this.debug(`shouldReconnect threw, treating close as terminal: ${String(err)}`);
      return false;
    }
  }

  // No-ops rather than null: Node `ws` emits an EventEmitter error on close-during-CONNECTING.
  private detach(socket: WebSocket): void {
    socket.onopen = (): void => {};
    socket.onmessage = (): void => {};
    socket.onerror = (): void => {};
    socket.onclose = (): void => {};
  }

  private emitMessage(event: WebSocket.MessageEvent): void {
    if (this.onmessage) {
      this.onmessage(event as unknown as MessageEvent);
    }
    for (const listener of [...this.listeners.message]) {
      listener(event as unknown as MessageEvent);
    }
  }

  private flushQueue(socket: WebSocket): void {
    const pending = this.queue;
    this.queue = [];
    for (const message of pending) {
      socket.send(message as ArrayBuffer);
    }
  }

  // delay = min * growth^(retries-1), capped. Jitter is in the base delay, not per attempt.
  private scheduleRetry(): void {
    if (this.closedByCaller) {
      return;
    }
    if (this.retries > this.options.maxRetries) {
      this.debug('max retries reached');
      this.retriesExhausted = true;
      this.rejectOpenWaiters(new Error('WebSocket reconnection attempts exhausted'));
      return;
    }

    const delay = Math.min(
      this.options.minReconnectionDelay *
        this.options.reconnectionDelayGrowFactor ** Math.max(0, this.retries - 1),
      this.options.maxReconnectionDelay,
    );
    this.debug(`reconnecting in ${delay}ms`);
    this.retryTimer = setTimeout(() => void this.open(), delay);
  }

  private async buildUrl(): Promise<string> {
    const provider = this.args.url;
    const base = typeof provider === 'string' ? provider : await provider();
    const rewritten = base.replace(/^http(s?):\/\//i, 'ws$1://');
    const query = buildQueryString(this.args.queryParameters);
    if (query.length === 0) {
      return rewritten;
    }
    const separator = rewritten.includes('?') ? '&' : '?';
    return `${rewritten}${separator}${query}`;
  }

  private clearTimers(): void {
    if (this.connectTimer) {
      clearTimeout(this.connectTimer);
      this.connectTimer = null;
    }
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    if (this.uptimeTimer) {
      clearTimeout(this.uptimeTimer);
      this.uptimeTimer = null;
    }
  }

  private resolveOpenWaiters(): void {
    const waiters = this.openWaiters;
    this.openWaiters = [];
    for (const waiter of waiters) {
      waiter.resolve();
    }
  }

  private rejectOpenWaiters(error: Error): void {
    const waiters = this.openWaiters;
    this.openWaiters = [];
    for (const waiter of waiters) {
      waiter.reject(error);
    }
  }

  private fireError(cause: unknown): void {
    const message =
      cause instanceof Error
        ? redactUrlsInText(cause.message)
        : typeof cause === 'object' && cause !== null && 'message' in cause
          ? redactUrlsInText(String((cause as { message: unknown }).message))
          : 'WebSocket error';
    this.debug(`error: ${message}`);
    this.dispatchEvent(new ErrorEvent(new Error(message), this));
  }

  private debug(message: string): void {
    if (this.options.debug) {
      console.log(`[websocket] ${this.url} ${message}`);
    }
  }
}

export namespace ReconnectingWebSocket {
  export const ReadyState = {
    CONNECTING: 0,
    OPEN: 1,
    CLOSING: 2,
    CLOSED: 3,
  } as const;
  export type ReadyState = (typeof ReadyState)[keyof typeof ReadyState];
}

function byteLength(message: ReconnectingWebSocket.Message): number {
  if (typeof message === 'string') {
    return message.length;
  }
  if (message instanceof ArrayBuffer) {
    return message.byteLength;
  }
  if (typeof Blob !== 'undefined' && message instanceof Blob) {
    return message.size;
  }
  return (message as ArrayBufferView).byteLength;
}
