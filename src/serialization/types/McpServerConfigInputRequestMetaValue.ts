import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputRequestMetaValueRequest,
  mcpServerConfigInputRequestMetaValueResponse,
} from '../../api/types/McpServerConfigInputRequestMetaValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigInputRequestMetaValue: core.serialization.Schema<
  McpServerConfigInputRequestMetaValue.Raw,
  ElevenLabs.McpServerConfigInputRequestMetaValue
> = mcpServerConfigInputRequestMetaValueResponse;

export declare namespace McpServerConfigInputRequestMetaValue {
  export type Raw =
    | string
    | number
    | number
    | boolean
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
