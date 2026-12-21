import * as core from '../../core';
import {
  WebhookToolApiSchemaConfigOutputMethod,
  webhookToolApiSchemaConfigOutputMethod,
} from './WebhookToolApiSchemaConfigOutputMethod';
import {
  QueryParamsJsonSchemaOutput,
  queryParamsJsonSchemaOutput,
} from './QueryParamsJsonSchemaOutput';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';
import { ResponseFilter, responseFilter } from './ResponseFilter';
import {
  WebhookToolApiSchemaConfigOutputContentType,
  webhookToolApiSchemaConfigOutputContentType,
} from './WebhookToolApiSchemaConfigOutputContentType';
import {
  WebhookToolApiSchemaConfigOutputAuthConnection,
  webhookToolApiSchemaConfigOutputAuthConnection,
} from './WebhookToolApiSchemaConfigOutputAuthConnection';
import {
  WebhookToolApiSchemaConfigOutputRequestHeadersValue,
  webhookToolApiSchemaConfigOutputRequestHeadersValue,
} from './WebhookToolApiSchemaConfigOutputRequestHeadersValue';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';

export interface WebhookToolApiSchemaConfigOutput {
  /** Headers that should be included in the request */
  requestHeaders?: Record<string, WebhookToolApiSchemaConfigOutputRequestHeadersValue>;
  /** The URL that the webhook will be sent to. May include path parameters, e.g. https://example.com/agents/{agent_id} */
  url: string;
  /** The HTTP method to use for the webhook */
  method?: WebhookToolApiSchemaConfigOutputMethod;
  /** Schema for path parameters, if any. The keys should match the placeholders in the URL. */
  pathParamsSchema?: Record<string, LiteralJsonSchemaProperty>;
  /** Schema for any query params, if any. These will be added to end of the URL as query params. Note: properties in a query param must all be literal types */
  queryParamsSchema?: QueryParamsJsonSchemaOutput;
  /** Schema for the body parameters, if any. Used for POST/PATCH/PUT requests. The schema should be an object which will be sent as the json body */
  requestBodySchema?: ObjectJsonSchemaPropertyOutput;
  /** Schema describing the expected response body structure. For documentation only; not surfaced to the LLM. */
  responseBodySchema?: ObjectJsonSchemaPropertyOutput;
  /** Optional allow-list filter applied to the response before the LLM sees it, so large responses don't pollute the context. Defaults to the full response. */
  responseFilter?: ResponseFilter;
  /** Content type for the request body. Only applies to POST/PUT/PATCH requests. */
  contentType?: WebhookToolApiSchemaConfigOutputContentType;
  /** URL placeholders resolved from the auth connection (e.g. secrets injected via UrlSecretAuthConnection) rather than from path_params_schema. */
  authResolvedParams?: string[];
  /** Optional auth connection to use for authentication with this webhook */
  authConnection?: WebhookToolApiSchemaConfigOutputAuthConnection;
}
/**
 * zurg schema for the WebhookToolApiSchemaConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const webhookToolApiSchemaConfigOutput: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigOutput
> = core.serialization.object({
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => webhookToolApiSchemaConfigOutputRequestHeadersValue),
      )
      .optional(),
  ),
  url: core.serialization.string(),
  method: core.serialization.lazy(() => webhookToolApiSchemaConfigOutputMethod).optional(),
  pathParamsSchema: core.serialization.property(
    'path_params_schema',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => literalJsonSchemaProperty),
      )
      .optional(),
  ),
  queryParamsSchema: core.serialization.property(
    'query_params_schema',
    core.serialization.lazy(() => queryParamsJsonSchemaOutput).optional(),
  ),
  requestBodySchema: core.serialization.property(
    'request_body_schema',
    core.serialization.lazy(() => objectJsonSchemaPropertyOutput).optional(),
  ),
  responseBodySchema: core.serialization.property(
    'response_body_schema',
    core.serialization.lazy(() => objectJsonSchemaPropertyOutput).optional(),
  ),
  responseFilter: core.serialization.property(
    'response_filter',
    core.serialization.lazy(() => responseFilter).optional(),
  ),
  contentType: core.serialization.property(
    'content_type',
    core.serialization.lazy(() => webhookToolApiSchemaConfigOutputContentType).optional(),
  ),
  authResolvedParams: core.serialization.property(
    'auth_resolved_params',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  authConnection: core.serialization.property(
    'auth_connection',
    core.serialization.lazy(() => webhookToolApiSchemaConfigOutputAuthConnection).optional(),
  ),
});
export const webhookToolApiSchemaConfigOutputResponse = webhookToolApiSchemaConfigOutput;
export const webhookToolApiSchemaConfigOutputRequest = webhookToolApiSchemaConfigOutput;
