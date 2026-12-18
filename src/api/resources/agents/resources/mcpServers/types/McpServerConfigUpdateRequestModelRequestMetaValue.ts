import * as core from '../../../../../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';
import {
  ConvAiDynamicVariable,
  convAiDynamicVariable,
} from '../../../../../types/ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from '../../../../../types/ConvAiEnvVarLocator';

export type McpServerConfigUpdateRequestModelRequestMetaValue =
  | string
  | number
  | number
  | boolean
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigUpdateRequestModelRequestMetaValue: core.serialization.Schema<
  any,
  McpServerConfigUpdateRequestModelRequestMetaValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigUpdateRequestModelRequestMetaValueResponse =
  mcpServerConfigUpdateRequestModelRequestMetaValue;
export const mcpServerConfigUpdateRequestModelRequestMetaValueRequest =
  mcpServerConfigUpdateRequestModelRequestMetaValue;
