import * as core from '../../core';

export interface InitializeConnectionMultiPronunciationDictionaryLocatorsItem {
  pronunciationDictionaryId: string;
  versionId: string;
}
/**
 * zurg schema for the InitializeConnectionMultiPronunciationDictionaryLocatorsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnectionMultiPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  any,
  InitializeConnectionMultiPronunciationDictionaryLocatorsItem
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string()),
});
export const initializeConnectionMultiPronunciationDictionaryLocatorsItemResponse =
  initializeConnectionMultiPronunciationDictionaryLocatorsItem;
export const initializeConnectionMultiPronunciationDictionaryLocatorsItemRequest =
  initializeConnectionMultiPronunciationDictionaryLocatorsItem;
