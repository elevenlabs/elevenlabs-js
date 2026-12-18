import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem } from '../../api/resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';
import type { BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem } from '../resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';

export const BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRules: core.serialization.Schema<
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRules.Raw,
  ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRules
> = core.serialization.list(
  core.serialization.lazy(
    () => bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem,
  ),
);

export declare namespace BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRules {
  export type Raw =
    BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Raw[];
}
