import * as core from '../../core';
import { AgentSummaryResponseModel, agentSummaryResponseModel } from './AgentSummaryResponseModel';

export interface GetAgentsPageResponseModel {
  /** A list of agents and their metadata */
  agents: AgentSummaryResponseModel[];
  /** The next cursor to paginate through the agents */
  nextCursor?: string;
  /** Whether there are more agents to paginate through */
  hasMore: boolean;
}
/**
 * zurg schema for the GetAgentsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentsPageResponseModel: core.serialization.Schema<
  any,
  GetAgentsPageResponseModel
> = core.serialization.object({
  agents: core.serialization.list(core.serialization.lazy(() => agentSummaryResponseModel)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAgentsPageResponseModelResponse = getAgentsPageResponseModel;
export const getAgentsPageResponseModelRequest = getAgentsPageResponseModel;
