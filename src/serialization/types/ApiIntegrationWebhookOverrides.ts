import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationWebhookOverridesRequest,
  apiIntegrationWebhookOverridesResponse,
} from '../../api/types/ApiIntegrationWebhookOverrides';
import type { ApiIntegrationWebhookOverridesRequestHeadersValue } from './ApiIntegrationWebhookOverridesRequestHeadersValue';
import type { ApiIntegrationWebhookOverridesSchemaOverridesValue } from './ApiIntegrationWebhookOverridesSchemaOverridesValue';
import type { ResponseFilterMode } from './ResponseFilterMode';

export const ApiIntegrationWebhookOverrides: core.serialization.Schema<
  ApiIntegrationWebhookOverrides.Raw,
  ElevenLabs.ApiIntegrationWebhookOverrides
> = apiIntegrationWebhookOverridesResponse;

export declare namespace ApiIntegrationWebhookOverrides {
  export interface Raw {
    schema_overrides?: Record<
      string,
      ApiIntegrationWebhookOverridesSchemaOverridesValue.Raw
    > | null;
    response_filter_mode?: ResponseFilterMode.Raw | null;
    response_filters?: string[] | null;
    request_headers?: Record<string, ApiIntegrationWebhookOverridesRequestHeadersValue.Raw> | null;
  }
}
