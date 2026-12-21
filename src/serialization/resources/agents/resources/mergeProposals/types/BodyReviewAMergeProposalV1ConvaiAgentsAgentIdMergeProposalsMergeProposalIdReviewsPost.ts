import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse,
} from '../../../../../../api/resources/agents/resources/mergeProposals/types/BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost';
import type { MergeProposalReviewState } from '../../../../../types/MergeProposalReviewState';

export const BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost: core.serialization.Schema<
  BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost.Raw,
  ElevenLabs.agents.mergeProposals.BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost
> = aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse;

export declare namespace BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost {
  export interface Raw {
    state: MergeProposalReviewState.Raw;
    comment?: string | null;
  }
}
