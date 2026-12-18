import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideTtsRequest,
  conversationInitiationClientDataConversationConfigOverrideTtsResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTts';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsModelId } from './ConversationInitiationClientDataConversationConfigOverrideTtsModelId';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem } from './ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem } from './ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';

export const ConversationInitiationClientDataConversationConfigOverrideTts: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTts.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTts
> = conversationInitiationClientDataConversationConfigOverrideTtsResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTts {
  export interface Raw {
    model_id?: ConversationInitiationClientDataConversationConfigOverrideTtsModelId.Raw | null;
    voice_id?: string | null;
    supported_voices?:
      | ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem.Raw[]
      | null;
    stability?: number | null;
    speed?: number | null;
    similarity_boost?: number | null;
    clone_strength?: number | null;
    gain_db?: number | null;
    pronunciation_dictionary_locators?:
      | ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem.Raw[]
      | null;
  }
}
