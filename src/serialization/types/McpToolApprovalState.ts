import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpToolApprovalState } from '../../api/types/McpToolApprovalState';

export const McpToolApprovalState: core.serialization.Schema<
  McpToolApprovalState.Raw,
  ElevenLabs.McpToolApprovalState
> = mcpToolApprovalState;

export declare namespace McpToolApprovalState {
  export type Raw = 'up_to_date' | 'needs_review' | 'not_approved';
}
