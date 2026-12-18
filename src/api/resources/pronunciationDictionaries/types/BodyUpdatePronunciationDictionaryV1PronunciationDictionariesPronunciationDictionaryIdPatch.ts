import * as core from '../../../../core';

export interface BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch {
  /** Whether to archive the pronunciation dictionary. */
  archived?: boolean;
  /** The name of the pronunciation dictionary, used for identification only. */
  name?: string;
}
/**
 * zurg schema for the BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch: core.serialization.Schema<
  any,
  BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch
> = core.serialization.object({
  archived: core.serialization.boolean().optional(),
  name: core.serialization.string().optional(),
});
export const pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse =
  bodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch;
export const pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest =
  bodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch;
