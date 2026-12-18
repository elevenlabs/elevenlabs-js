import * as core from '../../core';

export interface PronunciationDictionaryVersionLocator {
  /** The ID of the pronunciation dictionary. */
  pronunciationDictionaryId: string;
  /** The ID of the version of the pronunciation dictionary. If not provided, the latest version will be used. */
  versionId?: string;
}
/**
 * zurg schema for the PronunciationDictionaryVersionLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryVersionLocator: core.serialization.Schema<
  any,
  PronunciationDictionaryVersionLocator
> = core.serialization.object({
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
});
export const pronunciationDictionaryVersionLocatorResponse = pronunciationDictionaryVersionLocator;
export const pronunciationDictionaryVersionLocatorRequest = pronunciationDictionaryVersionLocator;
