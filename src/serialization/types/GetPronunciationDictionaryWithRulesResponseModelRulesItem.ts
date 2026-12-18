import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPronunciationDictionaryWithRulesResponseModelRulesItemRequest,
  getPronunciationDictionaryWithRulesResponseModelRulesItemResponse,
} from '../../api/types/GetPronunciationDictionaryWithRulesResponseModelRulesItem';
import type { PronunciationDictionaryAliasRuleResponseModel as _PronunciationDictionaryAliasRuleResponseModel } from './PronunciationDictionaryAliasRuleResponseModel';
import type { PronunciationDictionaryPhonemeRuleResponseModel as _PronunciationDictionaryPhonemeRuleResponseModel } from './PronunciationDictionaryPhonemeRuleResponseModel';

export const GetPronunciationDictionaryWithRulesResponseModelRulesItem: core.serialization.Schema<
  GetPronunciationDictionaryWithRulesResponseModelRulesItem.Raw,
  ElevenLabs.GetPronunciationDictionaryWithRulesResponseModelRulesItem
> = getPronunciationDictionaryWithRulesResponseModelRulesItemResponse;

export declare namespace GetPronunciationDictionaryWithRulesResponseModelRulesItem {
  export type Raw =
    | GetPronunciationDictionaryWithRulesResponseModelRulesItem.Alias
    | GetPronunciationDictionaryWithRulesResponseModelRulesItem.Phoneme;

  export interface Alias extends _PronunciationDictionaryAliasRuleResponseModel.Raw {
    type: 'alias';
  }
  export interface Phoneme extends _PronunciationDictionaryPhonemeRuleResponseModel.Raw {
    type: 'phoneme';
  }
}
