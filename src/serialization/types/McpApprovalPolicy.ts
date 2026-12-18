import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpApprovalPolicy } from '../../api/types/McpApprovalPolicy';

export const McpApprovalPolicy: core.serialization.Schema<
  McpApprovalPolicy.Raw,
  ElevenLabs.McpApprovalPolicy
> = mcpApprovalPolicy;

export declare namespace McpApprovalPolicy {
  export type Raw = 'auto_approve_all' | 'require_approval_all' | 'require_approval_per_tool';
}
