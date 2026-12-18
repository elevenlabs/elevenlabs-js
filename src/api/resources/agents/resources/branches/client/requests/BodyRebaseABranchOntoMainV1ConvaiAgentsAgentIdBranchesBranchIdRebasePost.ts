import { ConflictResolution, conflictResolution } from '../../../../../../types/ConflictResolution';

export interface BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost {
  /** The ID of the branch to pull changes from. Defaults to the agent's main branch. */
  sourceBranchId?: string;
  /** Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead. */
  conflictResolutions?: ConflictResolution[];
  /** Tip version of the branch being rebased (`source_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since. */
  branchTipId?: string;
  /** Tip version of the branch the changes are pulled from (`source_branch_id`, the main branch by default; `target_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since. */
  sourceTipId?: string;
}
