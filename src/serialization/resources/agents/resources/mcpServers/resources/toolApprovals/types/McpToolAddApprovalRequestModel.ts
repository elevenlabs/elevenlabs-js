import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolAddApprovalRequestModelRequest,
  mcpToolAddApprovalRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolApprovals/types/McpToolAddApprovalRequestModel';
import type { McpToolApprovalPolicy } from '../../../../../../../types/McpToolApprovalPolicy';

export const McpToolAddApprovalRequestModel: core.serialization.Schema<
  McpToolAddApprovalRequestModel.Raw,
  ElevenLabs.agents.mcpServers.toolApprovals.McpToolAddApprovalRequestModel
> = mcpToolAddApprovalRequestModelResponse;

export declare namespace McpToolAddApprovalRequestModel {
  export interface Raw {
    tool_name: string;
    tool_description: string;
    input_schema?: Record<string, unknown> | null;
    approval_policy?: McpToolApprovalPolicy.Raw | null;
  }
}
