import * as core from '../../core';
import { ResponseFilterMode, responseFilterMode } from './ResponseFilterMode';
import {
  ApiIntegrationWebhookOverridesSchemaOverridesValue,
  apiIntegrationWebhookOverridesSchemaOverridesValue,
} from './ApiIntegrationWebhookOverridesSchemaOverridesValue';
import {
  ApiIntegrationWebhookOverridesRequestHeadersValue,
  apiIntegrationWebhookOverridesRequestHeadersValue,
} from './ApiIntegrationWebhookOverridesRequestHeadersValue';

export interface ApiIntegrationWebhookOverrides {
  schemaOverrides?: Record<string, ApiIntegrationWebhookOverridesSchemaOverridesValue>;
  responseFilterMode?: ResponseFilterMode;
  responseFilters?: string[];
  requestHeaders?: Record<string, ApiIntegrationWebhookOverridesRequestHeadersValue>;
}
/**
 * zurg schema for the ApiIntegrationWebhookOverrides model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const apiIntegrationWebhookOverrides: core.serialization.Schema<
  any,
  ApiIntegrationWebhookOverrides
> = core.serialization.object({
  schemaOverrides: core.serialization.property(
    'schema_overrides',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => apiIntegrationWebhookOverridesSchemaOverridesValue),
      )
      .optional(),
  ),
  responseFilterMode: core.serialization.property(
    'response_filter_mode',
    core.serialization.lazy(() => responseFilterMode).optional(),
  ),
  responseFilters: core.serialization.property(
    'response_filters',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => apiIntegrationWebhookOverridesRequestHeadersValue),
      )
      .optional(),
  ),
});
export const apiIntegrationWebhookOverridesResponse = apiIntegrationWebhookOverrides;
export const apiIntegrationWebhookOverridesRequest = apiIntegrationWebhookOverrides;
