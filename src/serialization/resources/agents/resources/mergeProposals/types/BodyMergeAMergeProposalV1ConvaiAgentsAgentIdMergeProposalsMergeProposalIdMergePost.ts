import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse,
} from '../../../../../../api/resources/agents/resources/mergeProposals/types/BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost';

export const BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost: core.serialization.Schema<
  BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost.Raw,
  ElevenLabs.agents.mergeProposals.BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost
> = aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse;

export declare namespace BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost {
  export interface Raw {
    archive_source_branch?: boolean | null;
    force?: boolean | null;
  }
}
