import * as core from '../../core';
import {
  AgentKnowledgeBaseRagListingEntryResponseModel,
  agentKnowledgeBaseRagListingEntryResponseModel,
} from './AgentKnowledgeBaseRagListingEntryResponseModel';

export interface AgentKnowledgeBaseRagListingResponseModel {
  /** Entries the agent would be shown, folders first and then by name. Large folders are cut to the number of entries the agent is shown. */
  entries: AgentKnowledgeBaseRagListingEntryResponseModel[];
  /** Number of entries in the listed folder, including any not returned. */
  totalCount: number;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagListingResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagListingResponseModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagListingResponseModel
> = core.serialization.object({
  entries: core.serialization.list(
    core.serialization.lazy(() => agentKnowledgeBaseRagListingEntryResponseModel),
  ),
  totalCount: core.serialization.property('total_count', core.serialization.number()),
});
export const agentKnowledgeBaseRagListingResponseModelResponse =
  agentKnowledgeBaseRagListingResponseModel;
export const agentKnowledgeBaseRagListingResponseModelRequest =
  agentKnowledgeBaseRagListingResponseModel;
