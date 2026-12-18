import * as core from '../../core';
import { AutoRebaseAttempt, autoRebaseAttempt } from './AutoRebaseAttempt';

export interface BranchSyncStatus {
  /** ID of the branch this branch is kept in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. The main branch unless another was chosen. While the chosen branch is archived this still names it, and main is used in its place. */
  branchId: string;
  /** Latest automatic attempt to pull the synced branch's new versions in, run after each of them. Null when none has run since sync was turned on. */
  lastAttempt?: AutoRebaseAttempt;
}
/**
 * zurg schema for the BranchSyncStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const branchSyncStatus: core.serialization.Schema<any, BranchSyncStatus> =
  core.serialization.object({
    branchId: core.serialization.property('branch_id', core.serialization.string()),
    lastAttempt: core.serialization.property(
      'last_attempt',
      core.serialization.lazy(() => autoRebaseAttempt).optional(),
    ),
  });
export const branchSyncStatusResponse = branchSyncStatus;
export const branchSyncStatusRequest = branchSyncStatus;
