import { ConflictResolution, conflictResolution } from '../../../../../../types/ConflictResolution';

export interface BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost {
  /** The ID of the target branch to merge into. */
  targetBranchId: string;
  /** Whether to archive the source branch after merging */
  archiveSourceBranch?: boolean;
  /** Keep the source branch's value for every conflict instead of sending `conflict_resolutions` */
  force?: boolean;
  /** Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead. */
  conflictResolutions?: ConflictResolution[];
  /** Source branch tip version the conflicts were resolved against (`source_tip_version_id` of the preview). The request fails with 409 if the branch moved since. */
  sourceTipId?: string;
  /** Target branch tip version the conflicts were resolved against (`target_tip_version_id` of the preview). The request fails with 409 if the branch moved since. */
  targetTipId?: string;
}
