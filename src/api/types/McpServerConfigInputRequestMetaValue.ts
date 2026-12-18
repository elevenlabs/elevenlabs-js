import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

export type McpServerConfigInputRequestMetaValue =
  | string
  | number
  | number
  | boolean
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigInputRequestMetaValue: core.serialization.Schema<
  any,
  McpServerConfigInputRequestMetaValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigInputRequestMetaValueResponse = mcpServerConfigInputRequestMetaValue;
export const mcpServerConfigInputRequestMetaValueRequest = mcpServerConfigInputRequestMetaValue;
