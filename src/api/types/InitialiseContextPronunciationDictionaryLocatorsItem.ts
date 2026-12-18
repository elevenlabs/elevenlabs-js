import * as core from '../../core';

export interface InitialiseContextPronunciationDictionaryLocatorsItem {
  pronunciationDictionaryId: string;
  versionId: string;
}
/**
 * zurg schema for the InitialiseContextPronunciationDictionaryLocatorsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initialiseContextPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  any,
  InitialiseContextPronunciationDictionaryLocatorsItem
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string()),
});
export const initialiseContextPronunciationDictionaryLocatorsItemResponse =
  initialiseContextPronunciationDictionaryLocatorsItem;
export const initialiseContextPronunciationDictionaryLocatorsItemRequest =
  initialiseContextPronunciationDictionaryLocatorsItem;
