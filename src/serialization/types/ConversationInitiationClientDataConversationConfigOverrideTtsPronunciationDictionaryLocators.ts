import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem';
import type { ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem } from './ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem';

export const ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocators: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocators.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(
    () =>
      conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem,
  ),
);

export declare namespace ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocators {
  export type Raw =
    ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem.Raw[];
}
