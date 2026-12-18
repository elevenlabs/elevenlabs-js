import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listMcpToolsResponseModelRequest,
  listMcpToolsResponseModelResponse,
} from '../../api/types/ListMcpToolsResponseModel';
import type { McpToolApprovalStatus } from './McpToolApprovalStatus';
import type { Tool } from './Tool';

export const ListMcpToolsResponseModel: core.serialization.Schema<
  ListMcpToolsResponseModel.Raw,
  ElevenLabs.ListMcpToolsResponseModel
> = listMcpToolsResponseModelResponse;

export declare namespace ListMcpToolsResponseModel {
  export interface Raw {
    success: boolean;
    tools: Tool.Raw[];
    tool_approval_statuses?: McpToolApprovalStatus.Raw[] | null;
    error_message?: string | null;
  }
}
