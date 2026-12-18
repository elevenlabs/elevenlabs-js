import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputRequestHeadersValueRequest,
  mcpServerConfigInputRequestHeadersValueResponse,
} from '../../api/types/McpServerConfigInputRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigInputRequestHeadersValue: core.serialization.Schema<
  McpServerConfigInputRequestHeadersValue.Raw,
  ElevenLabs.McpServerConfigInputRequestHeadersValue
> = mcpServerConfigInputRequestHeadersValueResponse;

export declare namespace McpServerConfigInputRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
