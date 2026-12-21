import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  paginatedResultAgentMergeProposalResponseRequest,
  paginatedResultAgentMergeProposalResponseResponse,
} from '../../api/types/PaginatedResultAgentMergeProposalResponse';
import type { AgentMergeProposalResponse } from './AgentMergeProposalResponse';

export const PaginatedResultAgentMergeProposalResponse: core.serialization.Schema<
  PaginatedResultAgentMergeProposalResponse.Raw,
  ElevenLabs.PaginatedResultAgentMergeProposalResponse
> = paginatedResultAgentMergeProposalResponseResponse;

export declare namespace PaginatedResultAgentMergeProposalResponse {
  export interface Raw {
    results: AgentMergeProposalResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
