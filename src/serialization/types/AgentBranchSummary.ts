import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentBranchSummaryRequest,
  agentBranchSummaryResponse,
} from '../../api/types/AgentBranchSummary';
import type { BranchProtectionStatus } from './BranchProtectionStatus';
import type { BranchSyncStatus } from './BranchSyncStatus';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentBranchSummary: core.serialization.Schema<
  AgentBranchSummary.Raw,
  ElevenLabs.AgentBranchSummary
> = agentBranchSummaryResponse;

export declare namespace AgentBranchSummary {
  export interface Raw {
    id: string;
    name: string;
    agent_id: string;
    description: string;
    created_at: number;
    last_committed_at: number;
    is_archived: boolean;
    protection_status?: BranchProtectionStatus.Raw | null;
    auto_rebase?: boolean | null;
    sync_status?: BranchSyncStatus.Raw | null;
    access_info?: ResourceAccessInfo.Raw | null;
    current_live_percentage?: number | null;
    parent_branch_id?: string | null;
    base_branch_id?: string | null;
    draft_exists?: boolean | null;
    draft_created_at?: number | null;
    draft_is_behind_tip?: boolean | null;
    calls_7d?: number | null;
    commits_ahead?: number | null;
    commits_behind?: number | null;
    merged_into_branch_id?: string | null;
  }
}
