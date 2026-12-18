import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMergeProposalResponseRequest,
  agentMergeProposalResponseResponse,
} from '../../api/types/AgentMergeProposalResponse';
import type { AgentMergeProposalResponseOutcome } from './AgentMergeProposalResponseOutcome';
import type { MergeProposalComment } from './MergeProposalComment';
import type { MergeProposalReview } from './MergeProposalReview';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentMergeProposalResponse: core.serialization.Schema<
  AgentMergeProposalResponse.Raw,
  ElevenLabs.AgentMergeProposalResponse
> = agentMergeProposalResponseResponse;

export declare namespace AgentMergeProposalResponse {
  export interface Raw {
    id: string;
    agent_id: string;
    source_branch_id: string;
    target_branch_id: string;
    source_tip_version_id_at_creation: string;
    title: string;
    description?: string | null;
    requested_reviewer_user_ids?: string[] | null;
    reviews?: MergeProposalReview.Raw[] | null;
    comments?: MergeProposalComment.Raw[] | null;
    outcome?: AgentMergeProposalResponseOutcome.Raw | null;
    created_at: number;
    updated_at: number;
    author_user_id?: string | null;
    access_info?: ResourceAccessInfo.Raw | null;
  }
}
