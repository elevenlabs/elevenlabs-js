import * as core from '../../core';

export interface ConversationAgentResponseAgentResponseEventAttachmentsItem {
  url: string;
  name: string;
  mimeType?: string;
}
/**
 * zurg schema for the ConversationAgentResponseAgentResponseEventAttachmentsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationAgentResponseAgentResponseEventAttachmentsItem: core.serialization.Schema<
  any,
  ConversationAgentResponseAgentResponseEventAttachmentsItem
> = core.serialization.object({
  url: core.serialization.string(),
  name: core.serialization.string(),
  mimeType: core.serialization.property('mime_type', core.serialization.string().optional()),
});
export const conversationAgentResponseAgentResponseEventAttachmentsItemResponse =
  conversationAgentResponseAgentResponseEventAttachmentsItem;
export const conversationAgentResponseAgentResponseEventAttachmentsItemRequest =
  conversationAgentResponseAgentResponseEventAttachmentsItem;
