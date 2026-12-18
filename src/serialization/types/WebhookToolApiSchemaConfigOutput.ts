import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigOutputRequest,
  webhookToolApiSchemaConfigOutputResponse,
} from '../../api/types/WebhookToolApiSchemaConfigOutput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';
import type { QueryParamsJsonSchemaOutput } from './QueryParamsJsonSchemaOutput';
import type { ResponseFilter } from './ResponseFilter';
import type { WebhookToolApiSchemaConfigOutputAuthConnection } from './WebhookToolApiSchemaConfigOutputAuthConnection';
import type { WebhookToolApiSchemaConfigOutputContentType } from './WebhookToolApiSchemaConfigOutputContentType';
import type { WebhookToolApiSchemaConfigOutputMethod } from './WebhookToolApiSchemaConfigOutputMethod';
import type { WebhookToolApiSchemaConfigOutputRequestHeadersValue } from './WebhookToolApiSchemaConfigOutputRequestHeadersValue';

export const WebhookToolApiSchemaConfigOutput: core.serialization.Schema<
  WebhookToolApiSchemaConfigOutput.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigOutput
> = webhookToolApiSchemaConfigOutputResponse;

export declare namespace WebhookToolApiSchemaConfigOutput {
  export interface Raw {
    request_headers?: Record<
      string,
      WebhookToolApiSchemaConfigOutputRequestHeadersValue.Raw
    > | null;
    url: string;
    method?: WebhookToolApiSchemaConfigOutputMethod.Raw | null;
    path_params_schema?: Record<string, LiteralJsonSchemaProperty.Raw> | null;
    query_params_schema?: QueryParamsJsonSchemaOutput.Raw | null;
    request_body_schema?: ObjectJsonSchemaPropertyOutput.Raw | null;
    response_body_schema?: ObjectJsonSchemaPropertyOutput.Raw | null;
    response_filter?: ResponseFilter.Raw | null;
    content_type?: WebhookToolApiSchemaConfigOutputContentType.Raw | null;
    auth_resolved_params?: string[] | null;
    auth_connection?: WebhookToolApiSchemaConfigOutputAuthConnection.Raw | null;
  }
}
