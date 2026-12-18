import * as core from '../../../../../../core';
import {
  PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel,
  pronunciationDictionaryAliasRuleRequestModel,
} from '../../../../../types/PronunciationDictionaryAliasRuleRequestModel';
import {
  PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel,
  pronunciationDictionaryPhonemeRuleRequestModel,
} from '../../../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export type PronunciationDictionaryRule =
  | PronunciationDictionaryRule.Alias
  | PronunciationDictionaryRule.Phoneme;

export namespace PronunciationDictionaryRule {
  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel {
    type: 'phoneme';
  }
}

export const pronunciationDictionaryRule: core.serialization.Schema<
  any,
  PronunciationDictionaryRule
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
export const pronunciationDictionaryRuleResponse = pronunciationDictionaryRule;
export const pronunciationDictionaryRuleRequest = pronunciationDictionaryRule;
