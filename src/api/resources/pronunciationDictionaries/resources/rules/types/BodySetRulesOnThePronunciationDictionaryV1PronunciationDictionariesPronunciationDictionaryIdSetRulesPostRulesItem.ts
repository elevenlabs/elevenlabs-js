import * as core from '../../../../../../core';
import {
  PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel,
  pronunciationDictionaryAliasRuleRequestModel,
} from '../../../../../types/PronunciationDictionaryAliasRuleRequestModel';
import {
  PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel,
  pronunciationDictionaryPhonemeRuleRequestModel,
} from '../../../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export type BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem =

    | BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Alias
    | BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Phoneme;

export namespace BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem {
  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel {
    type: 'phoneme';
  }
}

export const bodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem: core.serialization.Schema<
  any,
  BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem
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
export const v1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItemResponse =
  bodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem;
export const v1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItemRequest =
  bodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem;
