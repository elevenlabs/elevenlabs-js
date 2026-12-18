import type * as core from '../../core';
import {
  ContentType,
  HttpMethod,
  BaseClientOptions,
  RetryOptions,
  ValidationOptions,
} from '../types';
import { PathSerializer } from '../serialization/path-serializer';
import { QuerySerializer } from '../serialization/query-serializer';
import { HeaderSerializer } from '../serialization/header-serializer';
import { CookieSerializer } from '../serialization/cookie-serializer';
import { HttpRequest } from '../hooks/hook';
import { SerializationStyle } from '../serialization/base-serializer';
import {
  CreateRequestParameters,
  RequestParameter,
  RequestPagination,
  RequestCursorPagination,
  ResponseDefinition,
  ErrorDefinition,
  isRequestCursorPagination,
  StreamEventShape,
} from './types';
import { RawResponse } from '../utils/fetcher';

/**
 * Represents an HTTP request with all necessary configuration and parameters.
 * Handles path/query/header/cookie serialization, pagination, validation, and retry logic.
 * This is the core request object passed through the handler chain for execution.
 *
 * @template PageSchema - The type of paginated data returned by this request
 */
export class Request<PageSchema = unknown[]> {
  public baseUrl: string = '';

  public headers: Map<string, RequestParameter> = new Map();

  public queryParams: Map<string, RequestParameter> = new Map();

  public pathParams: Map<string, RequestParameter> = new Map();

  public cookies: Map<string, RequestParameter> = new Map();

  public body?: any;

  public method: HttpMethod;

  public path: string;

  public config: BaseClientOptions;

  public responses: ResponseDefinition[];

  public errors: ErrorDefinition[];

  /**
   * The error statuses the operation declares. A declared status throws its typed error class; any
   * other error status throws the base error, as Fern's generated clients do. Left undefined, every
   * status the API declares anywhere throws its typed class.
   */
  public declaredErrorStatuses?: number[];

  public requestSchema: core.serialization.Schema<any, any>;

  public requestContentType: ContentType;

  public pagination?: RequestPagination<PageSchema> | RequestCursorPagination<PageSchema>;

  /** The next page's URL under `next_uri` pagination; replaces the built URL once set. */
  private nextUri?: string;

  /**
   * The body as the caller built it, kept for body-property pagination: request validation replaces
   * `body` with its serialized form before the first send, so each next page is rebuilt from this.
   */
  private pageBody?: Record<string, unknown>;

  public eventShape?: StreamEventShape;

  public onStreamOpen?: (rawResponse: RawResponse) => void;

  public filename?: string;

  public filenames?: string[];

  private readonly pathPattern: string;

  constructor(params: CreateRequestParameters<PageSchema>) {
    this.baseUrl = params.baseUrl;
    this.method = params.method;
    this.pathPattern = params.path;
    this.body = params.body;
    this.path = this.constructPath();
    this.config = params.config;
    this.pathParams = params.pathParams;
    this.headers = params.headers;
    this.queryParams = params.queryParams;
    this.cookies = params.cookies;
    this.responses = params.responses;
    this.errors = params.errors;
    this.requestSchema = params.requestSchema;
    this.requestContentType = params.requestContentType;
    this.pagination = params.pagination;
    if (params.pagination?.bodyProperty) {
      // An optional body the caller left out is still paged: the next page sends one.
      this.pageBody = (params.body ?? {}) as Record<string, unknown>;
    }
    this.startSteplessOffset();
    this.declaredErrorStatuses = params.declaredErrorStatuses;
    this.eventShape = params.eventShape;
    this.onStreamOpen = params.onStreamOpen;
    this.filename = params.filename;
    this.filenames = params.filenames;
  }

  /**
   * Adds a header parameter to the request with OpenAPI serialization rules.
   *
   * @param key - The header name
   * @param param - The parameter configuration including value, style, and encoding options
   */
  addHeaderParam(key: string, param: RequestParameter): void {
    if (param.value === undefined) {
      return;
    }

    if (param.explode === undefined) {
      param.explode = false;
    }

    if (param.style === undefined) {
      param.style = SerializationStyle.SIMPLE;
    }

    if (param.encode === undefined) {
      param.encode = false;
    }

    this.headers.set(key, param);
  }

  /**
   * Adds a query parameter to the request with OpenAPI serialization rules.
   *
   * @param key - The query parameter name
   * @param param - The parameter configuration including value, style, and encoding options
   */
  addQueryParam(key: string, param: RequestParameter): void {
    if (param.value === undefined) {
      return;
    }

    if (param.explode === undefined) {
      param.explode = true;
    }

    if (param.style === undefined) {
      param.style = SerializationStyle.FORM;
    }

    if (param.encode === undefined) {
      param.encode = true;
    }

    this.queryParams.set(key, param);
  }

  /**
   * Adds a path parameter to the request with OpenAPI serialization rules.
   *
   * @param key - The path parameter name (matches template variable in path pattern)
   * @param param - The parameter configuration including value, style, and encoding options
   */
  addPathParam(key: string, param: RequestParameter): void {
    if (param.value === undefined) {
      return;
    }

    if (param.explode === undefined) {
      param.explode = false;
    }

    if (param.style === undefined) {
      param.style = SerializationStyle.SIMPLE;
    }

    if (param.encode === undefined) {
      param.encode = true;
    }

    this.pathParams.set(key, param);
  }

  /**
   * Sets the request body if the value is defined.
   *
   * @param body - The request body to send
   */
  addBody(body: any): void {
    if (body === undefined) {
      return;
    }

    this.body = body;
  }

  /**
   * Updates this request from a modified hook request.
   * Used after hooks modify the request to sync changes back to the internal Request object.
   *
   * @param hookRequest - The modified request from hook processing
   */
  public updateFromHookRequest(hookRequest: HttpRequest): void {
    this.baseUrl = hookRequest.baseUrl;
    this.method = hookRequest.method;
    this.path = hookRequest.path;
    this.body = hookRequest.body;
  }

  /**
   * Constructs the complete URL by combining base URL, path with substituted parameters,
   * and serialized query string.
   *
   * @returns The fully constructed URL ready for HTTP execution
   */
  public constructFullUrl(): string {
    if (this.nextUri) {
      return this.nextUri;
    }
    const queryString = new QuerySerializer().serialize(this.queryParams);
    const path = this.constructPath();
    let baseUrl = this.baseUrl;

    return `${baseUrl}${path}${queryString}`;
  }

  /**
   * Creates a copy of this request with optional parameter overrides.
   * Useful for pagination where you need to modify parameters while keeping the rest intact.
   *
   * @param overrides - Optional parameters to override in the copied request
   * @returns A new Request instance with the specified overrides
   */
  public copy(overrides?: Partial<CreateRequestParameters>) {
    const createRequestParams: CreateRequestParameters = {
      baseUrl: overrides?.baseUrl ?? this.baseUrl,
      errors: overrides?.errors ?? this.errors,
      method: overrides?.method ?? this.method,
      path: overrides?.path ?? this.path,
      body: overrides?.body ?? this.body,
      config: overrides?.config ?? this.config,
      pathParams: overrides?.pathParams ?? this.pathParams,
      queryParams: overrides?.queryParams ?? this.queryParams,
      headers: overrides?.headers ?? this.headers,
      cookies: overrides?.cookies ?? this.cookies,
      responses: overrides?.responses ?? this.responses,
      requestSchema: overrides?.requestSchema ?? this.requestSchema,
      requestContentType: overrides?.requestContentType ?? this.requestContentType,
      declaredErrorStatuses: overrides?.declaredErrorStatuses ?? this.declaredErrorStatuses,
      eventShape: overrides?.eventShape ?? this.eventShape,
      onStreamOpen: overrides?.onStreamOpen ?? this.onStreamOpen,
      filename: overrides?.filename ?? this.filename,
      filenames: overrides?.filenames ?? this.filenames,
    };
    const copied = new Request({
      ...createRequestParams,
      ...overrides,
    });
    copied.nextUri = this.rebaseNextUri(overrides?.baseUrl);
    return copied;
  }

  /**
   * Serializes headers to a format suitable for HTTP execution.
   *
   * @returns Serialized headers as HeadersInit, or undefined if no headers
   */
  public getHeaders(): HeadersInit | undefined {
    if (!this.headers || !this.headers.size) {
      return undefined;
    }

    return new HeaderSerializer().serialize(this.headers);
  }

  /**
   * Serializes cookies to a format suitable for HTTP execution.
   *
   * @returns Serialized cookies as a record, or undefined if no cookies
   */
  public getCookies(): Record<string, string> | undefined {
    if (!this.cookies || !this.cookies.size) {
      return undefined;
    }

    return new CookieSerializer().serialize(this.cookies);
  }

  /** A stepless offset the caller left out starts at page 1, so the first request sends it too. */
  private startSteplessOffset(): void {
    if (
      !this.pagination ||
      isRequestCursorPagination(this.pagination) ||
      !(this.pagination.steplessOffset || this.pagination.pageIndex)
    ) {
      return;
    }
    const firstPage = this.pagination.pageIndex ? 0 : 1;
    const bodyProperty = this.pagination.bodyProperty;
    if (bodyProperty && this.pageBody) {
      const current = this.pageBody[bodyProperty];
      if (current === undefined || current === null) {
        this.pageBody = { ...this.pageBody, [bodyProperty]: firstPage };
        this.body = this.pageBody;
      }
      return;
    }
    const offsetParam = this.getOffsetParam();
    if (offsetParam && (offsetParam.value === undefined || offsetParam.value === null)) {
      offsetParam.value = firstPage;
    }
  }

  /**
   * Advances pagination parameters to fetch the next page.
   * Handles both cursor-based and limit-offset pagination strategies.
   *
   * @param cursor - The cursor value for cursor-based pagination (optional for limit-offset)
   * @param offsetIncrement - Fallback increment for offset pagination with no declared `pageSize`
   * (stepless offset — gap doc row 200), where the caller only learns the increment after fetching
   * a page (its item count). Ignored whenever `pageSize` is set, which always wins.
   */
  public nextPage(cursor?: string, offsetIncrement?: number): void {
    if (!this.pagination) {
      return;
    }

    const bodyProperty = this.pagination.bodyProperty;
    if (bodyProperty && this.pageBody) {
      const current = this.pageBody[bodyProperty];
      // A cursor replaces the property; an offset is a page number, so it moves by one (Fern's
      // behaviour for an offset with no step) and starts from page 1 when the caller sent none; a
      // caller-supplied 0 stays 0, so the next page is 1.
      const currentPage = current === undefined || current === null ? 1 : Number(current);
      // A page number that is not a number cannot be advanced; failing beats re-fetching one page forever.
      if (!isRequestCursorPagination(this.pagination) && !Number.isFinite(currentPage)) {
        throw new Error(`Cannot page: ${bodyProperty} is not a number (${String(current)}).`);
      }
      const next = isRequestCursorPagination(this.pagination) ? cursor : currentPage + 1;
      if (next !== undefined) {
        this.pageBody = { ...this.pageBody, [bodyProperty]: next };
        this.body = this.pageBody;
      }
      return;
    }

    // Check if this is cursor pagination using type guard
    if (isRequestCursorPagination(this.pagination)) {
      if (this.pagination.nextUri) {
        // The server may answer with a path only (Twilio's `next_page_uri`), so resolve it against the base URL.
        if (cursor !== undefined) {
          this.nextUri = this.resolveNextUri(cursor);
        }
        return;
      }
      const cursorParam = this.getCursorParam();
      if (cursorParam && cursor !== undefined) {
        cursorParam.value = cursor;
      }
      return;
    }

    // Handle limit-offset pagination
    const offsetParam = this.getOffsetParam();
    if (offsetParam) {
      const increment =
        this.pagination.steplessOffset || this.pagination.pageIndex
          ? 1
          : (this.pagination.pageSize ?? offsetIncrement);
      if (increment === undefined) {
        throw new Error('pageSize is required for limit-offset pagination');
      }
      // An omitted offset (a stepped pager the caller started without one) counts from item 0.
      offsetParam.value = Number(offsetParam.value ?? 0) + increment;
    }
  }

  private resolveNextUri(cursor: string): string {
    const leavesHost = (): Error =>
      new Error('Refusing to follow a next page URI that leaves the API host.');
    if (/^[a-z][a-z\d+.-]*:/i.test(this.baseUrl)) {
      const resolved = new URL(cursor, this.baseUrl);
      if (resolved.origin !== new URL(this.baseUrl).origin) {
        throw leavesHost();
      }
      return resolved.toString();
    }
    const resolved = new URL(cursor, 'https://base.invalid');
    if (resolved.origin !== 'https://base.invalid') {
      throw leavesHost();
    }
    return resolved.pathname.replace(/^\/+/, '/') + resolved.search + resolved.hash;
  }

  private rebaseNextUri(baseUrl?: string): string | undefined {
    if (
      !this.nextUri ||
      baseUrl === undefined ||
      baseUrl === this.baseUrl ||
      !this.nextUri.startsWith(this.baseUrl)
    ) {
      return this.nextUri;
    }
    return baseUrl + this.nextUri.slice(this.baseUrl.length);
  }

  private constructPath(): string {
    return new PathSerializer().serialize(this.pathPattern, this.pathParams);
  }

  private getOffsetParam(): RequestParameter | undefined {
    const offsetParam = this.getAllParams().find((param) => param.isOffset);
    return offsetParam;
  }

  private getCursorParam(): RequestParameter | undefined {
    const cursorParam = this.getAllParams().find((param) => param.isCursor);
    return cursorParam;
  }

  private getAllParams(): RequestParameter[] {
    const allParams: RequestParameter[] = [];

    this.headers.forEach((val, _) => {
      allParams.push(val);
    });

    this.queryParams.forEach((val, _) => {
      allParams.push(val);
    });

    this.pathParams.forEach((val, _) => {
      allParams.push(val);
    });

    this.cookies.forEach((val, _) => {
      allParams.push(val);
    });

    return allParams;
  }
}
