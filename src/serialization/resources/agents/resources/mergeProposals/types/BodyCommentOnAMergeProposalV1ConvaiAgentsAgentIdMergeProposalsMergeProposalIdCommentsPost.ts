import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostResponse,
} from '../../../../../../api/resources/agents/resources/mergeProposals/types/BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost';

export const BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost: core.serialization.Schema<
  BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost.Raw,
  ElevenLabs.agents.mergeProposals.BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost
> = aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostResponse;

export declare namespace BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost {
  export interface Raw {
    body: string;
  }
}
