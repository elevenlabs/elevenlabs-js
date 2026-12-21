import * as core from '../../core';

/**
 * A locator for other documents to be able to reference a specific dictionary and it's version.
This is a pydantic version of PronunciationDictionaryVersionLocatorDBModel.
Required to ensure compat with the rest of the agent data models.
 */
export interface ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem {
  /** The ID of the pronunciation dictionary */
  pronunciationDictionaryId: string;
  /** The ID of the version of the pronunciation dictionary */
  versionId: string;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string()),
});
export const clientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItemResponse =
  conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem;
export const clientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItemRequest =
  conversationInitiationClientDataConversationConfigOverrideTtsPronunciationDictionaryLocatorsItem;
