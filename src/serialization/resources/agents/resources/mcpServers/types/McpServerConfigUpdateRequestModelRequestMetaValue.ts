import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mcpServerConfigUpdateRequestModelRequestMetaValueRequest,
  mcpServerConfigUpdateRequestModelRequestMetaValueResponse,
} from '../../../../../../api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModelRequestMetaValue';
import type { ConvAiDynamicVariable } from '../../../../../types/ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from '../../../../../types/ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';

export const McpServerConfigUpdateRequestModelRequestMetaValue: core.serialization.Schema<
  McpServerConfigUpdateRequestModelRequestMetaValue.Raw,
  ElevenLabs.agents.mcpServers.McpServerConfigUpdateRequestModelRequestMetaValue
> = mcpServerConfigUpdateRequestModelRequestMetaValueResponse;

export declare namespace McpServerConfigUpdateRequestModelRequestMetaValue {
  export type Raw =
    | string
    | number
    | number
    | boolean
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
