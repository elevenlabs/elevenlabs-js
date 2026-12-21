import * as core from '../../../../../../core';

export interface BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost {
  /** Version of the agent whose content the branch goes back to. */
  versionId: string;
  /** Tip version of the branch the caller last saw. If the branch has a different tip when the revert runs, nothing changes and the request fails with 409 `branch_tip_changed`: load the branch again and retry. */
  expectedTipVersionId: string;
}
/**
 * zurg schema for the BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost: core.serialization.Schema<
  any,
  BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost
> = core.serialization.object({
  versionId: core.serialization.property('version_id', core.serialization.string()),
  expectedTipVersionId: core.serialization.property(
    'expected_tip_version_id',
    core.serialization.string(),
  ),
});
export const bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostResponse =
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost;
export const bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest =
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost;
