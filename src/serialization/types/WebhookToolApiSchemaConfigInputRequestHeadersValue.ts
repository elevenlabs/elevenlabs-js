import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigInputRequestHeadersValueRequest,
  webhookToolApiSchemaConfigInputRequestHeadersValueResponse,
} from '../../api/types/WebhookToolApiSchemaConfigInputRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const WebhookToolApiSchemaConfigInputRequestHeadersValue: core.serialization.Schema<
  WebhookToolApiSchemaConfigInputRequestHeadersValue.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigInputRequestHeadersValue
> = webhookToolApiSchemaConfigInputRequestHeadersValueResponse;

export declare namespace WebhookToolApiSchemaConfigInputRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
