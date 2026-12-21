import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type WebhookToolApiSchemaConfigOutputRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const webhookToolApiSchemaConfigOutputRequestHeadersValue: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigOutputRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const webhookToolApiSchemaConfigOutputRequestHeadersValueResponse =
  webhookToolApiSchemaConfigOutputRequestHeadersValue;
export const webhookToolApiSchemaConfigOutputRequestHeadersValueRequest =
  webhookToolApiSchemaConfigOutputRequestHeadersValue;
