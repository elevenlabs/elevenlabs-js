import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationWebhookOverridesRequestHeadersValueRequest,
  apiIntegrationWebhookOverridesRequestHeadersValueResponse,
} from '../../api/types/ApiIntegrationWebhookOverridesRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';

export const ApiIntegrationWebhookOverridesRequestHeadersValue: core.serialization.Schema<
  ApiIntegrationWebhookOverridesRequestHeadersValue.Raw,
  ElevenLabs.ApiIntegrationWebhookOverridesRequestHeadersValue
> = apiIntegrationWebhookOverridesRequestHeadersValueResponse;

export declare namespace ApiIntegrationWebhookOverridesRequestHeadersValue {
  export type Raw = string | ConvAiDynamicVariable.Raw;
}
