import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type CustomLlmRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const customLlmRequestHeadersValue: core.serialization.Schema<
  any,
  CustomLlmRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const customLlmRequestHeadersValueResponse = customLlmRequestHeadersValue;
export const customLlmRequestHeadersValueRequest = customLlmRequestHeadersValue;
