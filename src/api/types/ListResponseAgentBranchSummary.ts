import * as core from '../../core';
import { ListResponseMeta, listResponseMeta } from './ListResponseMeta';
import { AgentBranchSummary, agentBranchSummary } from './AgentBranchSummary';

export interface ListResponseAgentBranchSummary {
  meta?: ListResponseMeta;
  results: AgentBranchSummary[];
}
/**
 * zurg schema for the ListResponseAgentBranchSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listResponseAgentBranchSummary: core.serialization.Schema<
  any,
  ListResponseAgentBranchSummary
> = core.serialization.object({
  meta: core.serialization.lazy(() => listResponseMeta).optional(),
  results: core.serialization.list(core.serialization.lazy(() => agentBranchSummary)),
});
export const listResponseAgentBranchSummaryResponse = listResponseAgentBranchSummary;
export const listResponseAgentBranchSummaryRequest = listResponseAgentBranchSummary;
