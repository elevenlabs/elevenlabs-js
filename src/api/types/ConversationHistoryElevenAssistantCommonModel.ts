import * as core from '../../core';

export interface ConversationHistoryElevenAssistantCommonModel {
  isElevenAssistant?: boolean;
}
/**
 * zurg schema for the ConversationHistoryElevenAssistantCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryElevenAssistantCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryElevenAssistantCommonModel
> = core.serialization.object({
  isElevenAssistant: core.serialization.property(
    'is_eleven_assistant',
    core.serialization.boolean().optional(),
  ),
});
export const conversationHistoryElevenAssistantCommonModelResponse =
  conversationHistoryElevenAssistantCommonModel;
export const conversationHistoryElevenAssistantCommonModelRequest =
  conversationHistoryElevenAssistantCommonModel;
