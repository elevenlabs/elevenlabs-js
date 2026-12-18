import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpToolApprovalPolicy } from '../../api/types/McpToolApprovalPolicy';

export const McpToolApprovalPolicy: core.serialization.Schema<
  McpToolApprovalPolicy.Raw,
  ElevenLabs.McpToolApprovalPolicy
> = mcpToolApprovalPolicy;

export declare namespace McpToolApprovalPolicy {
  export type Raw = 'auto_approved' | 'requires_approval';
}
