import * as core from '../../../../../../core';
import { ConflictResolution, conflictResolution } from '../../../../../types/ConflictResolution';
import { BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost } from '../client/requests/BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost';

export type { BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost };
/**
 * zurg schema for the BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost =
  core.serialization.object({
    archiveSourceBranch: core.serialization.property(
      'archive_source_branch',
      core.serialization.boolean().optional(),
    ),
    force: core.serialization.boolean().optional(),
    conflictResolutions: core.serialization.property(
      'conflict_resolutions',
      core.serialization.list(core.serialization.lazy(() => conflictResolution)).optional(),
    ),
    sourceTipId: core.serialization.property(
      'source_tip_id',
      core.serialization.string().optional(),
    ),
    targetTipId: core.serialization.property(
      'target_tip_id',
      core.serialization.string().optional(),
    ),
  });
export const branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse =
  bodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost;
export const aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest =
  bodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost;
