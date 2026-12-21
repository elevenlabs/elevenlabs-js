import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest,
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostResponse,
} from '../../../../../../api/resources/agents/resources/branches/types/BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost';

export const BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost: core.serialization.Schema<
  BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost.Raw,
  ElevenLabs.agents.branches.BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost
> = bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostResponse;

export declare namespace BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost {
  export interface Raw {
    version_id: string;
    expected_tip_version_id: string;
  }
}
