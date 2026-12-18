import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItemRequest,
  clientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem';

export const ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem
> = clientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItemResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
