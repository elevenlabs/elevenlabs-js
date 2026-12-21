import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mcpServerRequestModelRequest,
  mcpServerRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/mcpServers/types/McpServerRequestModel';
import type { McpServerConfigInput } from '../../../../../types/McpServerConfigInput';

export const McpServerRequestModel: core.serialization.Schema<
  McpServerRequestModel.Raw,
  ElevenLabs.agents.mcpServers.McpServerRequestModel
> = mcpServerRequestModelResponse;

export declare namespace McpServerRequestModel {
  export interface Raw {
    config: McpServerConfigInput.Raw;
  }
}
