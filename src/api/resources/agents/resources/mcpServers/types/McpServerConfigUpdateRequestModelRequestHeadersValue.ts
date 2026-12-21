import * as core from '../../../../../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';
import {
  ConvAiDynamicVariable,
  convAiDynamicVariable,
} from '../../../../../types/ConvAiDynamicVariable';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from '../../../../../types/ConvAiEnvVarLocator';

export type McpServerConfigUpdateRequestModelRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable
  | ConvAiEnvVarLocator;

export const mcpServerConfigUpdateRequestModelRequestHeadersValue: core.serialization.Schema<
  any,
  McpServerConfigUpdateRequestModelRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
  core.serialization.lazy(() => convAiEnvVarLocator),
]);
export const mcpServerConfigUpdateRequestModelRequestHeadersValueResponse =
  mcpServerConfigUpdateRequestModelRequestHeadersValue;
export const mcpServerConfigUpdateRequestModelRequestHeadersValueRequest =
  mcpServerConfigUpdateRequestModelRequestHeadersValue;
