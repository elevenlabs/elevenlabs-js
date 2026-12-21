import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest,
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse,
} from '../../../../../../api/resources/agents/resources/mergeProposals/types/BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost';

export const BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost: core.serialization.Schema<
  BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost.Raw,
  ElevenLabs.agents.mergeProposals.BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost
> = bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse;

export declare namespace BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost {
  export interface Raw {
    source_branch_id: string;
    target_branch_id: string;
    title: string;
    description?: string | null;
    requested_reviewer_user_ids?: string[] | null;
    issue_id?: string | null;
    triage_ticket_id?: string | null;
  }
}
