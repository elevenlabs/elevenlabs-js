import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig,
  conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig,
} from './ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig';

/**
 * Configuration for turn detection
 */
export interface ConversationInitiationClientDataConversationConfigOverrideTurn {
  /** Configuration for soft timeout functionality. Provides immediate feedback during longer LLM responses. */
  softTimeoutConfig?: ConversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig;
  /** What the agent says when it detects a noisy environment. */
  noisyEnvironmentMessage?: string;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideTurn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideTurn: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTurn
> = core.serialization.object({
  softTimeoutConfig: core.serialization.property(
    'soft_timeout_config',
    core.serialization
      .lazy(() => conversationInitiationClientDataConversationConfigOverrideTurnSoftTimeoutConfig)
      .optional(),
  ),
  noisyEnvironmentMessage: core.serialization.property(
    'noisy_environment_message',
    core.serialization.string().optional(),
  ),
});
export const conversationInitiationClientDataConversationConfigOverrideTurnResponse =
  conversationInitiationClientDataConversationConfigOverrideTurn;
export const conversationInitiationClientDataConversationConfigOverrideTurnRequest =
  conversationInitiationClientDataConversationConfigOverrideTurn;
