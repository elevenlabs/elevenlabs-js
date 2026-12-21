import * as core from '../../core';

export interface ConversationHistoryErrorCommonModel {
  code: number;
  reason?: string;
}
/**
 * zurg schema for the ConversationHistoryErrorCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryErrorCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryErrorCommonModel
> = core.serialization.object({
  code: core.serialization.number(),
  reason: core.serialization.string().optional(),
});
export const conversationHistoryErrorCommonModelResponse = conversationHistoryErrorCommonModel;
export const conversationHistoryErrorCommonModelRequest = conversationHistoryErrorCommonModel;
