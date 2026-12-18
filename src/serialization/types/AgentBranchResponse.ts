import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentBranchResponseRequest,
  agentBranchResponseResponse,
} from '../../api/types/AgentBranchResponse';
import type { AgentBranchBasicInfo } from './AgentBranchBasicInfo';
import type { AgentVersionMetadata } from './AgentVersionMetadata';
import type { BranchProtectionStatus } from './BranchProtectionStatus';
import type { BranchSyncStatus } from './BranchSyncStatus';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentBranchResponse: core.serialization.Schema<
  AgentBranchResponse.Raw,
  ElevenLabs.AgentBranchResponse
> = agentBranchResponseResponse;

export declare namespace AgentBranchResponse {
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
    parent_branch?: AgentBranchBasicInfo.Raw | null;
    most_recent_versions?: AgentVersionMetadata.Raw[] | null;
  }
}
