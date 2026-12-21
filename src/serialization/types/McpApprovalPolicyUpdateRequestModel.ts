import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpApprovalPolicyUpdateRequestModelRequest,
  mcpApprovalPolicyUpdateRequestModelResponse,
} from '../../api/types/McpApprovalPolicyUpdateRequestModel';
import type { McpApprovalPolicy } from './McpApprovalPolicy';

export const McpApprovalPolicyUpdateRequestModel: core.serialization.Schema<
  McpApprovalPolicyUpdateRequestModel.Raw,
  ElevenLabs.McpApprovalPolicyUpdateRequestModel
> = mcpApprovalPolicyUpdateRequestModelResponse;

export declare namespace McpApprovalPolicyUpdateRequestModel {
  export interface Raw {
    approval_policy: McpApprovalPolicy.Raw;
  }
}
