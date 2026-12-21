import * as core from '../../core';

/**
 * Configuration for conversational events
 */
export interface ConversationInitiationClientDataConversationConfigOverrideConversation {
  /** If enabled audio will not be processed and only text will be used, use to avoid audio pricing. */
  textOnly?: boolean;
  /** The maximum duration of a conversation in seconds */
  maxDurationSeconds?: number;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideConversation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideConversation: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideConversation
> = core.serialization.object({
  textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
  maxDurationSeconds: core.serialization.property(
    'max_duration_seconds',
    core.serialization.number().optional(),
  ),
});
export const conversationInitiationClientDataConversationConfigOverrideConversationResponse =
  conversationInitiationClientDataConversationConfigOverrideConversation;
export const conversationInitiationClientDataConversationConfigOverrideConversationRequest =
  conversationInitiationClientDataConversationConfigOverrideConversation;
