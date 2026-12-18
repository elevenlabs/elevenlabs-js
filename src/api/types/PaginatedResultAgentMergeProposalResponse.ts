import * as core from '../../core';
import {
  AgentMergeProposalResponse,
  agentMergeProposalResponse,
} from './AgentMergeProposalResponse';

export interface PaginatedResultAgentMergeProposalResponse {
  results: AgentMergeProposalResponse[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the PaginatedResultAgentMergeProposalResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const paginatedResultAgentMergeProposalResponse: core.serialization.Schema<
  any,
  PaginatedResultAgentMergeProposalResponse
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => agentMergeProposalResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const paginatedResultAgentMergeProposalResponseResponse =
  paginatedResultAgentMergeProposalResponse;
export const paginatedResultAgentMergeProposalResponseRequest =
  paginatedResultAgentMergeProposalResponse;
