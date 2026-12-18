import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest,
  pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse,
} from '../../../../api/resources/pronunciationDictionaries/types/BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch';

export const BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch: core.serialization.Schema<
  BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch.Raw,
  ElevenLabs.pronunciationDictionaries.BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch
> = pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse;

export declare namespace BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch {
  export interface Raw {
    archived?: boolean | null;
    name?: string | null;
  }
}
