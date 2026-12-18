import * as core from '../../core';
import {
  PronunciationDictionaryAliasRuleResponseModel as _PronunciationDictionaryAliasRuleResponseModel,
  pronunciationDictionaryAliasRuleResponseModel,
} from './PronunciationDictionaryAliasRuleResponseModel';
import {
  PronunciationDictionaryPhonemeRuleResponseModel as _PronunciationDictionaryPhonemeRuleResponseModel,
  pronunciationDictionaryPhonemeRuleResponseModel,
} from './PronunciationDictionaryPhonemeRuleResponseModel';

export type GetPronunciationDictionaryWithRulesResponseModelRulesItem =
  | GetPronunciationDictionaryWithRulesResponseModelRulesItem.Alias
  | GetPronunciationDictionaryWithRulesResponseModelRulesItem.Phoneme;

export namespace GetPronunciationDictionaryWithRulesResponseModelRulesItem {
  export interface Alias extends _PronunciationDictionaryAliasRuleResponseModel {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleResponseModel {
    type: 'phoneme';
  }
}

export const getPronunciationDictionaryWithRulesResponseModelRulesItem: core.serialization.Schema<
  any,
  GetPronunciationDictionaryWithRulesResponseModelRulesItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  alias: core.serialization.lazyObject(
    () =>
      pronunciationDictionaryAliasRuleResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  phoneme: core.serialization.lazyObject(
    () =>
      pronunciationDictionaryPhonemeRuleResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const getPronunciationDictionaryWithRulesResponseModelRulesItemResponse =
  getPronunciationDictionaryWithRulesResponseModelRulesItem;
export const getPronunciationDictionaryWithRulesResponseModelRulesItemRequest =
  getPronunciationDictionaryWithRulesResponseModelRulesItem;
