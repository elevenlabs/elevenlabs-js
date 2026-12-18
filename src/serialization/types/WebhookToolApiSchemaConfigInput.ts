import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigInputRequest,
  webhookToolApiSchemaConfigInputResponse,
} from '../../api/types/WebhookToolApiSchemaConfigInput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';
import type { QueryParamsJsonSchemaInput } from './QueryParamsJsonSchemaInput';
import type { ResponseFilter } from './ResponseFilter';
import type { WebhookToolApiSchemaConfigInputAuthConnection } from './WebhookToolApiSchemaConfigInputAuthConnection';
import type { WebhookToolApiSchemaConfigInputContentType } from './WebhookToolApiSchemaConfigInputContentType';
import type { WebhookToolApiSchemaConfigInputMethod } from './WebhookToolApiSchemaConfigInputMethod';
import type { WebhookToolApiSchemaConfigInputRequestHeadersValue } from './WebhookToolApiSchemaConfigInputRequestHeadersValue';

export const WebhookToolApiSchemaConfigInput: core.serialization.Schema<
  WebhookToolApiSchemaConfigInput.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigInput
> = webhookToolApiSchemaConfigInputResponse;

export declare namespace WebhookToolApiSchemaConfigInput {
  export interface Raw {
    request_headers?: Record<string, WebhookToolApiSchemaConfigInputRequestHeadersValue.Raw> | null;
    url: string;
    method?: WebhookToolApiSchemaConfigInputMethod.Raw | null;
    path_params_schema?: Record<string, LiteralJsonSchemaProperty.Raw> | null;
    query_params_schema?: QueryParamsJsonSchemaInput.Raw | null;
    request_body_schema?: ObjectJsonSchemaPropertyInput.Raw | null;
    response_body_schema?: ObjectJsonSchemaPropertyInput.Raw | null;
    response_filter?: ResponseFilter.Raw | null;
    content_type?: WebhookToolApiSchemaConfigInputContentType.Raw | null;
    auth_resolved_params?: string[] | null;
    auth_connection?: WebhookToolApiSchemaConfigInputAuthConnection.Raw | null;
  }
}
