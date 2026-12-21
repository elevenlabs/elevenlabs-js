import * as core from '../../core';
import { BranchProtectionStatus, branchProtectionStatus } from './BranchProtectionStatus';
import { BranchSyncStatus, branchSyncStatus } from './BranchSyncStatus';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { AgentBranchBasicInfo, agentBranchBasicInfo } from './AgentBranchBasicInfo';
import { AgentVersionMetadata, agentVersionMetadata } from './AgentVersionMetadata';

export interface AgentBranchResponse {
  id: string;
  name: string;
  agentId: string;
  description: string;
  createdAt: number;
  lastCommittedAt: number;
  isArchived: boolean;
  protectionStatus?: BranchProtectionStatus;
  autoRebase?: boolean;
  /** Set while the branch is kept in sync with another branch: automatically (`auto_rebase`), or with a chosen branch other than main. Null otherwise. */
  syncStatus?: BranchSyncStatus;
  /** Access information for the branch */
  accessInfo?: ResourceAccessInfo;
  /** Percentage of traffic live on the branch */
  currentLivePercentage?: number;
  /** Parent branch of the branch */
  parentBranch?: AgentBranchBasicInfo;
  /** Most recent versions on the branch */
  mostRecentVersions?: AgentVersionMetadata[];
}
/**
 * zurg schema for the AgentBranchResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentBranchResponse: core.serialization.Schema<any, AgentBranchResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    description: core.serialization.string(),
    createdAt: core.serialization.property('created_at', core.serialization.number()),
    lastCommittedAt: core.serialization.property('last_committed_at', core.serialization.number()),
    isArchived: core.serialization.property('is_archived', core.serialization.boolean()),
    protectionStatus: core.serialization.property(
      'protection_status',
      core.serialization.lazy(() => branchProtectionStatus).optional(),
    ),
    autoRebase: core.serialization.property('auto_rebase', core.serialization.boolean().optional()),
    syncStatus: core.serialization.property(
      'sync_status',
      core.serialization.lazy(() => branchSyncStatus).optional(),
    ),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo).optional(),
    ),
    currentLivePercentage: core.serialization.property(
      'current_live_percentage',
      core.serialization.number().optional(),
    ),
    parentBranch: core.serialization.property(
      'parent_branch',
      core.serialization.lazy(() => agentBranchBasicInfo).optional(),
    ),
    mostRecentVersions: core.serialization.property(
      'most_recent_versions',
      core.serialization.list(core.serialization.lazy(() => agentVersionMetadata)).optional(),
    ),
  });
export const agentBranchResponseResponse = agentBranchResponse;
export const agentBranchResponseRequest = agentBranchResponse;
