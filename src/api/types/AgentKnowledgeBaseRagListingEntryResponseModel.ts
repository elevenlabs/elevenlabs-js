import * as core from '../../core';

export interface AgentKnowledgeBaseRagListingEntryResponseModel {
  /** ID of the document or folder. */
  id: string;
  /** Name of the document or folder. */
  name: string;
  /** Whether the entry is a folder. */
  isFolder: boolean;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagListingEntryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagListingEntryResponseModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagListingEntryResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  isFolder: core.serialization.property('is_folder', core.serialization.boolean()),
});
export const agentKnowledgeBaseRagListingEntryResponseModelResponse =
  agentKnowledgeBaseRagListingEntryResponseModel;
export const agentKnowledgeBaseRagListingEntryResponseModelRequest =
  agentKnowledgeBaseRagListingEntryResponseModel;
