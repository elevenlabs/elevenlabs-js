import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type WebhookToolApiSchemaConfigInputRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const webhookToolApiSchemaConfigInputRequestHeadersValue: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigInputRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const webhookToolApiSchemaConfigInputRequestHeadersValueResponse =
  webhookToolApiSchemaConfigInputRequestHeadersValue;
export const webhookToolApiSchemaConfigInputRequestHeadersValueRequest =
  webhookToolApiSchemaConfigInputRequestHeadersValue;
