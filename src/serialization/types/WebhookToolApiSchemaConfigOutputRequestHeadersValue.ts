import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigOutputRequestHeadersValueRequest,
  webhookToolApiSchemaConfigOutputRequestHeadersValueResponse,
} from '../../api/types/WebhookToolApiSchemaConfigOutputRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const WebhookToolApiSchemaConfigOutputRequestHeadersValue: core.serialization.Schema<
  WebhookToolApiSchemaConfigOutputRequestHeadersValue.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigOutputRequestHeadersValue
> = webhookToolApiSchemaConfigOutputRequestHeadersValueResponse;

export declare namespace WebhookToolApiSchemaConfigOutputRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
