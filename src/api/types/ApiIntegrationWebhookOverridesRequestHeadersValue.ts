import * as core from '../../core';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';

export type ApiIntegrationWebhookOverridesRequestHeadersValue = string | ConvAiDynamicVariable;

export const apiIntegrationWebhookOverridesRequestHeadersValue: core.serialization.Schema<
  any,
  ApiIntegrationWebhookOverridesRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiDynamicVariable),
]);
export const apiIntegrationWebhookOverridesRequestHeadersValueResponse =
  apiIntegrationWebhookOverridesRequestHeadersValue;
export const apiIntegrationWebhookOverridesRequestHeadersValueRequest =
  apiIntegrationWebhookOverridesRequestHeadersValue;
