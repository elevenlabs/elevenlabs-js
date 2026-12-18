import * as core from '../../../../../../core';
import {
  BranchProtectionStatus,
  branchProtectionStatus,
} from '../../../../../types/BranchProtectionStatus';

export interface BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch {
  /** New name for the branch. Must be unique within the agent. */
  name?: string;
  /** New description for the branch. Pass an empty string to clear it. */
  description?: string;
  /** Whether the branch should be archived */
  isArchived?: boolean;
  /** The protection level for the branch */
  protectionStatus?: BranchProtectionStatus;
  /** When true, rebase this branch automatically after each new version of the branch it is kept in sync with (`sync_branch_id`, main by default). Cannot be enabled on the main branch, or while this branch is more protected than a non-main branch it is kept in sync with. */
  autoRebase?: boolean;
  /** ID of the branch to keep this branch in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. Pass the main branch's ID to sync with main again. Must be the main branch or the active branch this branch was created from (`parent_branch_id`). At most 10 branches can be kept in sync with one another in a row. Cannot be set on the main branch. */
  syncBranchId?: string;
}
/**
 * zurg schema for the BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch: core.serialization.Schema<
  any,
  BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch
> = core.serialization.object({
  name: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  isArchived: core.serialization.property('is_archived', core.serialization.boolean().optional()),
  protectionStatus: core.serialization.property(
    'protection_status',
    core.serialization.lazy(() => branchProtectionStatus).optional(),
  ),
  autoRebase: core.serialization.property('auto_rebase', core.serialization.boolean().optional()),
  syncBranchId: core.serialization.property(
    'sync_branch_id',
    core.serialization.string().optional(),
  ),
});
export const bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse =
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch;
export const bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest =
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch;
