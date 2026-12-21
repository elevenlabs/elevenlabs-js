import * as core from '../../core';

export interface ConversationHistoryRagUsageCommonModel {
  usageCount: number;
  embeddingModel: string;
}
/**
 * zurg schema for the ConversationHistoryRagUsageCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryRagUsageCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryRagUsageCommonModel
> = core.serialization.object({
  usageCount: core.serialization.property('usage_count', core.serialization.number()),
  embeddingModel: core.serialization.property('embedding_model', core.serialization.string()),
});
export const conversationHistoryRagUsageCommonModelResponse =
  conversationHistoryRagUsageCommonModel;
export const conversationHistoryRagUsageCommonModelRequest = conversationHistoryRagUsageCommonModel;
