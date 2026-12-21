import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServersResponseModelRequest,
  mcpServersResponseModelResponse,
} from '../../api/types/McpServersResponseModel';
import type { McpServerResponseModel } from './McpServerResponseModel';

export const McpServersResponseModel: core.serialization.Schema<
  McpServersResponseModel.Raw,
  ElevenLabs.McpServersResponseModel
> = mcpServersResponseModelResponse;

export declare namespace McpServersResponseModel {
  export interface Raw {
    mcp_servers: McpServerResponseModel.Raw[];
  }
}
