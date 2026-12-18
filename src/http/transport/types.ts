import type * as core from '../../core';
import {
  ContentType,
  HttpMethod,
  BaseClientOptions,
  RetryOptions,
  ValidationOptions,
} from '../types';
import { SerializationStyle } from '../serialization/base-serializer';
import { ElevenLabsError } from '../errors/throwable-error';
import { RawResponse } from '../utils/fetcher';

/**
 * Defines an expected response format with schema validation.
 * Used to match and validate responses based on content type and status code.
 */
export interface ResponseDefinition {
  /** Schema for validating the response body */
  schema: core.serialization.Schema<any, any>;
  /** The content type of this response (e.g., 'application/json') */
  contentType: ContentType;
  /** The HTTP status code this definition applies to */
  status: number;
}

/**
 * Defines an error response format with custom error class.
 * Used to throw typed errors based on content type and status code.
 */
export interface ErrorDefinition {
  /** The error class to instantiate, exposing a static `from` factory */
  error: (new (...args: any[]) => ElevenLabsError) & {
    from(message: string, response?: unknown): ElevenLabsError;
  };
  /** The content type of this error response */
  contentType: ContentType;
  /** The HTTP status code this error applies to */
  status: number;
}

export type StreamEventShape =
  | { type: 'json'; messageTerminator: string; rawText?: boolean }
  | {
      type: 'sse';
      streamTerminator?: string;
      eventDiscriminator?: string;
      resumable?: boolean;
      /**
       * Hand each payload to the caller as text instead of parsing it. Set for an untyped
       * (`type: string`) item schema, which does not describe what is inside `data:`.
       */
      rawText?: boolean;
    };

/**
 * Parameters required to create a Request instance.
 * Contains all configuration needed for HTTP execution, validation, and error handling.
 *
 * @template Page - The type of paginated data items
 */
export interface CreateRequestParameters<Page = unknown[]> {
  baseUrl: string;
  method: HttpMethod;
  body?: any;
  headers: Map<string, RequestParameter>;
  queryParams: Map<string, RequestParameter>;
  pathParams: Map<string, RequestParameter>;
  cookies: Map<string, RequestParameter>;
  path: string;
  config: BaseClientOptions;
  responses: ResponseDefinition[];
  errors: ErrorDefinition[];
  requestSchema: core.serialization.Schema<any, any>;
  requestContentType: ContentType;
  pagination?: RequestPagination<Page> | RequestCursorPagination<Page>;
  declaredErrorStatuses?: number[];
  eventShape?: StreamEventShape;
  onStreamOpen?: (rawResponse: RawResponse) => void;
  filename?: string;
  filenames?: string[];
}

/**
 * Represents a request parameter with serialization metadata.
 * Wraps a value with OpenAPI serialization instructions for proper encoding.
 */
export interface RequestParameter {
  /** The parameter name (may be undefined for path substitution) */
  key: string | undefined;
  /** The actual parameter value */
  value: unknown;
  /** Whether to explode arrays/objects into multiple parameters */
  explode: boolean;
  /** Whether to URL-encode the value */
  encode: boolean;
  /** The OpenAPI serialization style (e.g., SIMPLE, FORM, MATRIX) */
  style: SerializationStyle;
  /** Whether this parameter is a pagination limit */
  isLimit: boolean;
  /** Whether this parameter is a pagination offset */
  isOffset: boolean;
  /** Whether this parameter is a pagination cursor */
  isCursor: boolean;
}

/**
 * Configuration for limit-offset pagination.
 * Used for traditional page-based pagination with size and offset.
 *
 * @template Page - The type of page data
 */
export interface RequestPagination<Page> {
  /** The number of items per page */
  pageSize?: number;
  /**
   * When set, the offset is this property of the request body (a page number advanced by one)
   * rather than a query parameter.
   */
  bodyProperty?: string;
  /**
   * Offset with no `step`: the offset is a page index. The first request sends 1 when the caller gave
   * none, and every next request adds exactly 1.
   */
  steplessOffset?: boolean;
  /**
   * The offset is a page index (`offsetSemantics: page-index`): the first request sends 0 when the
   * caller gave none, and every next request adds exactly 1 whatever the page size.
   */
  pageIndex?: boolean;
  /** JSON path to extract page data from response */
  pagePath: string[];
  /** Schema for validating page data */
  pageSchema?: core.serialization.Schema<any, Page>;
}

/**
 * Configuration for cursor-based pagination.
 * Used for stateless pagination with cursor tokens.
 *
 * @template Page - The type of page data
 */
export interface RequestCursorPagination<Page> {
  /** JSON path to extract page data from response */
  pagePath: string[];
  /** Schema for validating page data */
  pageSchema?: core.serialization.Schema<any, Page>;
  /** JSON path to extract next cursor from response */
  cursorPath: string[];
  /** Schema for validating cursor value */
  cursorSchema?: core.serialization.Schema<any, any>;
  /** When set, the cursor is this property of the request body rather than a query parameter. */
  bodyProperty?: string;
  /** When set, the cursor is the whole URL of the next page (`x-fern-pagination` `next_uri`). */
  nextUri?: boolean;
}

/**
 * Type guard to determine if pagination configuration is cursor-based.
 *
 * @template Page - The type of page data
 * @param pagination - The pagination configuration to check
 * @returns true if cursor-based pagination, false otherwise
 */
export function isRequestCursorPagination<Page>(
  pagination: RequestPagination<Page> | RequestCursorPagination<Page> | undefined,
): pagination is RequestCursorPagination<Page> {
  return !!pagination && 'cursorPath' in pagination;
}
