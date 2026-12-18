import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest,
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse,
} from '../../../../../../api/resources/agents/resources/branches/types/BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost';
import type { ConflictResolution } from '../../../../../types/ConflictResolution';

export const BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost: core.serialization.Schema<
  BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost.Raw,
  ElevenLabs.agents.branches.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost
> =
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse as unknown as core.serialization.Schema<
    BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost.Raw,
    ElevenLabs.agents.branches.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost
  >;

export declare namespace BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost {
  export interface Raw {
    conflict_resolutions?: ConflictResolution.Raw[] | null;
    branch_tip_id?: string | null;
    source_tip_id?: string | null;
  }
}
