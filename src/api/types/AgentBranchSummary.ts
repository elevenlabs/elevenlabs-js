import * as core from '../../core';
import { BranchProtectionStatus, branchProtectionStatus } from './BranchProtectionStatus';
import { BranchSyncStatus, branchSyncStatus } from './BranchSyncStatus';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AgentBranchSummary {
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
  /** ID of the parent branch */
  parentBranchId?: string;
  /** ID of the branch `commits_ahead` and `commits_behind` compare against: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (main when that branch is archived). Null for main itself. */
  baseBranchId?: string;
  /** Whether a draft exists for the branch */
  draftExists?: boolean;
  /** Unix seconds when the caller's draft on this branch was first created, or null when they have no draft. A draft created before last_committed_at was written against a config the branch has since moved past, so it may not reflect the current one. */
  draftCreatedAt?: number;
  /** Whether the caller's draft on this branch was created before the branch's last commit, meaning it was written against a config the branch has since moved past and may not reflect the current one. */
  draftIsBehindTip?: boolean;
  /** Number of calls in the last 7 days */
  calls7D?: number;
  /** Number of commits on this branch not yet on its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (main when that branch is archived). Relative to their common ancestor. Null if it could not be computed (e.g. no common ancestor, or the branch history exceeds the comparison budget). */
  commitsAhead?: number;
  /** Number of commits on its base branch not yet incorporated into this branch. The base branch is the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (main when that branch is archived). Relative to their common ancestor. Null if it could not be computed (e.g. no common ancestor, or the branch history exceeds the comparison budget). */
  commitsBehind?: number;
  /** ID of the branch this branch's tip version was merged into, if any */
  mergedIntoBranchId?: string;
}
/**
 * zurg schema for the AgentBranchSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentBranchSummary: core.serialization.Schema<any, AgentBranchSummary> =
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
    parentBranchId: core.serialization.property(
      'parent_branch_id',
      core.serialization.string().optional(),
    ),
    baseBranchId: core.serialization.property(
      'base_branch_id',
      core.serialization.string().optional(),
    ),
    draftExists: core.serialization.property(
      'draft_exists',
      core.serialization.boolean().optional(),
    ),
    draftCreatedAt: core.serialization.property(
      'draft_created_at',
      core.serialization.number().optional(),
    ),
    draftIsBehindTip: core.serialization.property(
      'draft_is_behind_tip',
      core.serialization.boolean().optional(),
    ),
    calls7D: core.serialization.property('calls_7d', core.serialization.number().optional()),
    commitsAhead: core.serialization.property(
      'commits_ahead',
      core.serialization.number().optional(),
    ),
    commitsBehind: core.serialization.property(
      'commits_behind',
      core.serialization.number().optional(),
    ),
    mergedIntoBranchId: core.serialization.property(
      'merged_into_branch_id',
      core.serialization.string().optional(),
    ),
  });
export const agentBranchSummaryResponse = agentBranchSummary;
export const agentBranchSummaryRequest = agentBranchSummary;
