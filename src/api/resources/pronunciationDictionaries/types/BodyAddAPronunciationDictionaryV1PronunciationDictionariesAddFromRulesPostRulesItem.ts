import * as core from '../../../../core';
import {
  PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel,
  pronunciationDictionaryAliasRuleRequestModel,
} from '../../../types/PronunciationDictionaryAliasRuleRequestModel';
import {
  PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel,
  pronunciationDictionaryPhonemeRuleRequestModel,
} from '../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export type BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem =
  | BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Alias
  | BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem.Phoneme;

export namespace BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem {
  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel {
    type: 'phoneme';
  }
}

export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem: core.serialization.Schema<
  any,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  alias: core.serialization.lazyObject(
    () =>
      pronunciationDictionaryAliasRuleRequestModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  phoneme: core.serialization.lazyObject(
    () =>
      pronunciationDictionaryPhonemeRuleRequestModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const addAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItemResponse =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem;
export const addAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItemRequest =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem;
