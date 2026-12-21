import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest,
  branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse,
} from '../../../../../../api/resources/agents/resources/branches/types/BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost';
import type { ConflictResolution } from '../../../../../types/ConflictResolution';

export const BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost: core.serialization.Schema<
  BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost.Raw,
  ElevenLabs.agents.branches.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost
> =
  branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse as unknown as core.serialization.Schema<
    BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost.Raw,
    ElevenLabs.agents.branches.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost
  >;

export declare namespace BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost {
  export interface Raw {
    archive_source_branch?: boolean | null;
    force?: boolean | null;
    conflict_resolutions?: ConflictResolution.Raw[] | null;
    source_tip_id?: string | null;
    target_tip_id?: string | null;
  }
}
