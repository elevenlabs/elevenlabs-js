import * as core from '../../core';

/**
 * Configuration for soft timeout functionality. Provides immediate feedback during longer LLM responses.
 */
export interface ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig {
  /** Message to show when the first soft timeout is reached while waiting for LLM response. Supports dynamic variables (e.g., {{system__time}}, {{custom_variable}}). */
  message?: string;
  /** Extra static filler messages for subsequent soft timeouts in the same LLM generation. The first timeout uses `message`. If fewer messages are configured than `max_soft_timeouts_per_generation`, the last configured message is repeated; otherwise a built-in filler is used. */
  additionalSoftTimeoutMessages?: string[];
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig
> = core.serialization.object({
  message: core.serialization.string().optional(),
  additionalSoftTimeoutMessages: core.serialization.property(
    'additional_soft_timeout_messages',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfigResponse =
  conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig;
export const conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfigRequest =
  conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig;
