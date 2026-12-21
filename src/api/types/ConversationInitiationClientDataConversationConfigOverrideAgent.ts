import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPrompt,
  conversationInitiationClientDataConversationConfigOverrideAgentPrompt,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPrompt';

/**
 * Agent specific configuration
 */
export interface ConversationInitiationClientDataConversationConfigOverrideAgent {
  /** If non-empty, the first message the agent will say. If empty, the agent waits for the user to start the discussion. */
  firstMessage?: string;
  /** Language of the agent - used for ASR and TTS */
  language?: string;
  /** If non-empty, the message the agent will send when max conversation duration is reached. */
  maxConversationDurationMessage?: string;
  /** The prompt for the agent */
  prompt?: ConversationInitiationClientDataConversationConfigOverrideAgentPrompt;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideAgent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideAgent: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgent
> = core.serialization.object({
  firstMessage: core.serialization.property(
    'first_message',
    core.serialization.string().optional(),
  ),
  language: core.serialization.string().optional(),
  maxConversationDurationMessage: core.serialization.property(
    'max_conversation_duration_message',
    core.serialization.string().optional(),
  ),
  prompt: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideAgentPrompt)
    .optional(),
});
export const conversationInitiationClientDataConversationConfigOverrideAgentResponse =
  conversationInitiationClientDataConversationConfigOverrideAgent;
export const conversationInitiationClientDataConversationConfigOverrideAgentRequest =
  conversationInitiationClientDataConversationConfigOverrideAgent;
