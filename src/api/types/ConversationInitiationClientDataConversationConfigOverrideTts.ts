import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideTtsModelId,
  conversationInitiationClientDataConversationConfigOverrideTtsModelId,
} from './ConversationInitiationClientDataConversationConfigOverrideTtsModelId';
import {
  ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem,
} from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';
import {
  ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem,
  conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem,
} from './ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem';

/**
 * Configuration for conversational text to speech
 */
export interface ConversationInitiationClientDataConversationConfigOverrideTts {
  /** The model to use for TTS */
  modelId?: ConversationInitiationClientDataConversationConfigOverrideTtsModelId;
  /** The voice ID to use for TTS */
  voiceId?: string;
  /** Additional supported voices for the agent */
  supportedVoices?: ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem[];
  /** The stability of generated speech */
  stability?: number;
  /** The speed of generated speech */
  speed?: number;
  /** The similarity boost for generated speech */
  similarityBoost?: number;
  /** The clone strength for generated speech */
  cloneStrength?: number;
  /** The gain in dB for generated speech */
  gainDb?: number;
  /** The pronunciation dictionary locators */
  pronunciationDictionaryLocators?: ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem[];
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideTts model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideTts: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTts
> = core.serialization.object({
  modelId: core.serialization.property(
    'model_id',
    core.serialization
      .lazy(() => conversationInitiationClientDataConversationConfigOverrideTtsModelId)
      .optional(),
  ),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  supportedVoices: core.serialization.property(
    'supported_voices',
    core.serialization
      .list(
        core.serialization.lazy(
          () => conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem,
        ),
      )
      .optional(),
  ),
  stability: core.serialization.number().optional(),
  speed: core.serialization.number().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.number().optional(),
  ),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.number().optional(),
  ),
  gainDb: core.serialization.property('gain_db', core.serialization.number().optional()),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(
        core.serialization.lazy(
          () =>
            conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem,
        ),
      )
      .optional(),
  ),
});
export const conversationInitiationClientDataConversationConfigOverrideTtsResponse =
  conversationInitiationClientDataConversationConfigOverrideTts;
export const conversationInitiationClientDataConversationConfigOverrideTtsRequest =
  conversationInitiationClientDataConversationConfigOverrideTts;
