import * as core from '../../core';

export interface PronunciationDictionaryLocatorResponseModel {
  pronunciationDictionaryId: string;
  versionId?: string;
}
/**
 * zurg schema for the PronunciationDictionaryLocatorResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryLocatorResponseModel: core.serialization.Schema<
  any,
  PronunciationDictionaryLocatorResponseModel
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
});
export const pronunciationDictionaryLocatorResponseModelResponse =
  pronunciationDictionaryLocatorResponseModel;
export const pronunciationDictionaryLocatorResponseModelRequest =
  pronunciationDictionaryLocatorResponseModel;
