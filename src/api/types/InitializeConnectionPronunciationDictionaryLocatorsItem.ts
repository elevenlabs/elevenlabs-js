import * as core from '../../core';

export interface InitializeConnectionPronunciationDictionaryLocatorsItem {
  pronunciationDictionaryId: string;
  versionId: string;
}
/**
 * zurg schema for the InitializeConnectionPronunciationDictionaryLocatorsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnectionPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  any,
  InitializeConnectionPronunciationDictionaryLocatorsItem
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string()),
});
export const initializeConnectionPronunciationDictionaryLocatorsItemResponse =
  initializeConnectionPronunciationDictionaryLocatorsItem;
export const initializeConnectionPronunciationDictionaryLocatorsItemRequest =
  initializeConnectionPronunciationDictionaryLocatorsItem;
