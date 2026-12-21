import * as core from '../../core';
import { AgentIssueResponseModel, agentIssueResponseModel } from './AgentIssueResponseModel';

export interface GetAgentIssuesPageResponseModel {
  issues: AgentIssueResponseModel[];
  /** Deprecated: use `issues`. */
  agentConversationTickets: AgentIssueResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetAgentIssuesPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentIssuesPageResponseModel: core.serialization.Schema<
  any,
  GetAgentIssuesPageResponseModel
> = core.serialization.object({
  issues: core.serialization.list(core.serialization.lazy(() => agentIssueResponseModel)),
  agentConversationTickets: core.serialization.property(
    'agent_conversation_tickets',
    core.serialization.list(core.serialization.lazy(() => agentIssueResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAgentIssuesPageResponseModelResponse = getAgentIssuesPageResponseModel;
export const getAgentIssuesPageResponseModelRequest = getAgentIssuesPageResponseModel;
