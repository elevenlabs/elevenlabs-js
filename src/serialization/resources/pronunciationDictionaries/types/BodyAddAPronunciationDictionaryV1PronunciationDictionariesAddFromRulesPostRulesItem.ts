import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  addAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItemRequest,
  addAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItemResponse,
} from '../../../../api/resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';
import type { PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel } from '../../../types/PronunciationDictionaryAliasRuleRequestModel';
import type { PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel } from '../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export const BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem: core.serialization.Schema<
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Raw,
  ElevenLabs.pronunciationDictionaries.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem
> = addAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItemResponse;

export declare namespace BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem {
  export type Raw =
    | BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Alias
    | BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Phoneme;

  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel.Raw {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel.Raw {
    type: 'phoneme';
  }
}
