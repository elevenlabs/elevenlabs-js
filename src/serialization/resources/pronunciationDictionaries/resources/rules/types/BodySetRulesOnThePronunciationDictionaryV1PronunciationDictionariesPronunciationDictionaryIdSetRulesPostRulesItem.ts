import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  v1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItemRequest,
  v1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItemResponse,
} from '../../../../../../api/resources/pronunciationDictionaries/resources/rules/types/BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem';
import type { PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel } from '../../../../../types/PronunciationDictionaryAliasRuleRequestModel';
import type { PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel } from '../../../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export const BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem: core.serialization.Schema<
  BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Raw,
  ElevenLabs.pronunciationDictionaries.rules.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem
> = v1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItemResponse;

export declare namespace BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem {
  export type Raw =
    | BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Alias
    | BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Phoneme;

  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel.Raw {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel.Raw {
    type: 'phoneme';
  }
}
