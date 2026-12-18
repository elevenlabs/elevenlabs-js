import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mcpServerConfigUpdateRequestModelRequestHeadersValueRequest,
  mcpServerConfigUpdateRequestModelRequestHeadersValueResponse,
} from '../../../../../../api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModelRequestHeadersValue';
import type { ConvAiDynamicVariable } from '../../../../../types/ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from '../../../../../types/ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';

export const McpServerConfigUpdateRequestModelRequestHeadersValue: core.serialization.Schema<
  McpServerConfigUpdateRequestModelRequestHeadersValue.Raw,
  ElevenLabs.agents.mcpServers.McpServerConfigUpdateRequestModelRequestHeadersValue
> = mcpServerConfigUpdateRequestModelRequestHeadersValueResponse;

export declare namespace McpServerConfigUpdateRequestModelRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
