import * as core from '../../core';

/**
 * Configuration for conversational transcription
 */
export interface ConversationInitiationClientDataConversationConfigOverrideAsr {
  /** Keywords to boost prediction probability for */
  keywords?: string[];
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideAsr model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideAsr: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAsr
> = core.serialization.object({
  keywords: core.serialization.list(core.serialization.string()).optional(),
});
export const conversationInitiationClientDataConversationConfigOverrideAsrResponse =
  conversationInitiationClientDataConversationConfigOverrideAsr;
export const conversationInitiationClientDataConversationConfigOverrideAsrRequest =
  conversationInitiationClientDataConversationConfigOverrideAsr;
