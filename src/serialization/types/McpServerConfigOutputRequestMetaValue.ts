import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputRequestMetaValueRequest,
  mcpServerConfigOutputRequestMetaValueResponse,
} from '../../api/types/McpServerConfigOutputRequestMetaValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigOutputRequestMetaValue: core.serialization.Schema<
  McpServerConfigOutputRequestMetaValue.Raw,
  ElevenLabs.McpServerConfigOutputRequestMetaValue
> = mcpServerConfigOutputRequestMetaValueResponse;

export declare namespace McpServerConfigOutputRequestMetaValue {
  export type Raw =
    | string
    | number
    | number
    | boolean
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
