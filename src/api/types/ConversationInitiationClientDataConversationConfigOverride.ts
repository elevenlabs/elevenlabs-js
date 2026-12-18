import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideAsr,
  conversationInitiationClientDataConversationConfigOverrideAsr,
} from './ConversationInitiationClientDataConversationConfigOverrideAsr';
import {
  ConversationInitiationClientDataConversationConfigOverrideTurn,
  conversationInitiationClientDataConversationConfigOverrideTurn,
} from './ConversationInitiationClientDataConversationConfigOverrideTurn';
import {
  ConversationInitiationClientDataConversationConfigOverrideTts,
  conversationInitiationClientDataConversationConfigOverrideTts,
} from './ConversationInitiationClientDataConversationConfigOverrideTts';
import {
  ConversationInitiationClientDataConversationConfigOverrideConversation,
  conversationInitiationClientDataConversationConfigOverrideConversation,
} from './ConversationInitiationClientDataConversationConfigOverrideConversation';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgent,
  conversationInitiationClientDataConversationConfigOverrideAgent,
} from './ConversationInitiationClientDataConversationConfigOverrideAgent';

export interface ConversationInitiationClientDataConversationConfigOverride {
  /** Configuration for conversational transcription */
  asr?: ConversationInitiationClientDataConversationConfigOverrideAsr;
  /** Configuration for turn detection */
  turn?: ConversationInitiationClientDataConversationConfigOverrideTurn;
  /** Configuration for conversational text to speech */
  tts?: ConversationInitiationClientDataConversationConfigOverrideTts;
  /** Configuration for conversational events */
  conversation?: ConversationInitiationClientDataConversationConfigOverrideConversation;
  /** Agent specific configuration */
  agent?: ConversationInitiationClientDataConversationConfigOverrideAgent;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverride: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverride
> = core.serialization.object({
  asr: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideAsr)
    .optional(),
  turn: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideTurn)
    .optional(),
  tts: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideTts)
    .optional(),
  conversation: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideConversation)
    .optional(),
  agent: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideAgent)
    .optional(),
});
export const conversationInitiationClientDataConversationConfigOverrideResponse =
  conversationInitiationClientDataConversationConfigOverride;
export const conversationInitiationClientDataConversationConfigOverrideRequest =
  conversationInitiationClientDataConversationConfigOverride;
