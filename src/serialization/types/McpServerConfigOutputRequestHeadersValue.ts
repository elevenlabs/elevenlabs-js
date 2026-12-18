import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputRequestHeadersValueRequest,
  mcpServerConfigOutputRequestHeadersValueResponse,
} from '../../api/types/McpServerConfigOutputRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigOutputRequestHeadersValue: core.serialization.Schema<
  McpServerConfigOutputRequestHeadersValue.Raw,
  ElevenLabs.McpServerConfigOutputRequestHeadersValue
> = mcpServerConfigOutputRequestHeadersValueResponse;

export declare namespace McpServerConfigOutputRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
