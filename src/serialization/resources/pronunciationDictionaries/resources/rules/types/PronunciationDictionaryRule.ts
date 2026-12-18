import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  pronunciationDictionaryRuleRequest,
  pronunciationDictionaryRuleResponse,
} from '../../../../../../api/resources/pronunciationDictionaries/resources/rules/types/PronunciationDictionaryRule';
import type { PronunciationDictionaryAliasRuleRequestModel as _PronunciationDictionaryAliasRuleRequestModel } from '../../../../../types/PronunciationDictionaryAliasRuleRequestModel';
import type { PronunciationDictionaryPhonemeRuleRequestModel as _PronunciationDictionaryPhonemeRuleRequestModel } from '../../../../../types/PronunciationDictionaryPhonemeRuleRequestModel';

export const PronunciationDictionaryRule: core.serialization.Schema<
  PronunciationDictionaryRule.Raw,
  ElevenLabs.pronunciationDictionaries.rules.PronunciationDictionaryRule
> = pronunciationDictionaryRuleResponse;

export declare namespace PronunciationDictionaryRule {
  export type Raw = PronunciationDictionaryRule.Alias | PronunciationDictionaryRule.Phoneme;

  export interface Alias extends _PronunciationDictionaryAliasRuleRequestModel.Raw {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleRequestModel.Raw {
    type: 'phoneme';
  }
}
