import * as core from '../../core';
import { ListResponseMeta, listResponseMeta } from './ListResponseMeta';
import {
  AgentDeploymentHistoryItem,
  agentDeploymentHistoryItem,
} from './AgentDeploymentHistoryItem';

export interface ListResponseAgentDeploymentHistoryItem {
  meta?: ListResponseMeta;
  results: AgentDeploymentHistoryItem[];
}
/**
 * zurg schema for the ListResponseAgentDeploymentHistoryItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listResponseAgentDeploymentHistoryItem: core.serialization.Schema<
  any,
  ListResponseAgentDeploymentHistoryItem
> = core.serialization.object({
  meta: core.serialization.lazy(() => listResponseMeta).optional(),
  results: core.serialization.list(core.serialization.lazy(() => agentDeploymentHistoryItem)),
});
export const listResponseAgentDeploymentHistoryItemResponse =
  listResponseAgentDeploymentHistoryItem;
export const listResponseAgentDeploymentHistoryItemRequest = listResponseAgentDeploymentHistoryItem;
