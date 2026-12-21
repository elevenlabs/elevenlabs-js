import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolApprovalHashRequest,
  mcpToolApprovalHashResponse,
} from '../../api/types/McpToolApprovalHash';
import type { McpToolApprovalPolicy } from './McpToolApprovalPolicy';

export const McpToolApprovalHash: core.serialization.Schema<
  McpToolApprovalHash.Raw,
  ElevenLabs.McpToolApprovalHash
> = mcpToolApprovalHashResponse;

export declare namespace McpToolApprovalHash {
  export interface Raw {
    tool_name: string;
    tool_hash: string;
    approval_policy?: McpToolApprovalPolicy.Raw | null;
  }
}
