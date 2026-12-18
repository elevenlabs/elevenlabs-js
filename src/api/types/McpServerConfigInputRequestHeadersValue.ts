import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type McpServerConfigInputRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigInputRequestHeadersValue: core.serialization.Schema<
  any,
  McpServerConfigInputRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigInputRequestHeadersValueResponse =
  mcpServerConfigInputRequestHeadersValue;
export const mcpServerConfigInputRequestHeadersValueRequest =
  mcpServerConfigInputRequestHeadersValue;
