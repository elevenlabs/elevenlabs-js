import * as core from '../../../../../../core';
import { ConflictResolution, conflictResolution } from '../../../../../types/ConflictResolution';
import { BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost } from '../client/requests/BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost';

export type { BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost };
/**
 * zurg schema for the BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost =
  core.serialization.object({
    conflictResolutions: core.serialization.property(
      'conflict_resolutions',
      core.serialization.list(core.serialization.lazy(() => conflictResolution)).optional(),
    ),
    branchTipId: core.serialization.property(
      'branch_tip_id',
      core.serialization.string().optional(),
    ),
    sourceTipId: core.serialization.property(
      'source_tip_id',
      core.serialization.string().optional(),
    ),
  });
export const bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse =
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost;
export const bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest =
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost;
