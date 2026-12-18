import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type McpServerConfigOutputRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigOutputRequestHeadersValue: core.serialization.Schema<
  any,
  McpServerConfigOutputRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigOutputRequestHeadersValueResponse =
  mcpServerConfigOutputRequestHeadersValue;
export const mcpServerConfigOutputRequestHeadersValueRequest =
  mcpServerConfigOutputRequestHeadersValue;
