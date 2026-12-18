import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type McpServerConfigOutputRequestMetaValue =
  | string
  | number
  | number
  | boolean
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigOutputRequestMetaValue: core.serialization.Schema<
  any,
  McpServerConfigOutputRequestMetaValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigOutputRequestMetaValueResponse = mcpServerConfigOutputRequestMetaValue;
export const mcpServerConfigOutputRequestMetaValueRequest = mcpServerConfigOutputRequestMetaValue;
