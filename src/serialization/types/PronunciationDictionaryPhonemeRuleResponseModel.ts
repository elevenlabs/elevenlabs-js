import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryPhonemeRuleResponseModelRequest,
  pronunciationDictionaryPhonemeRuleResponseModelResponse,
} from '../../api/types/PronunciationDictionaryPhonemeRuleResponseModel';

export const PronunciationDictionaryPhonemeRuleResponseModel: core.serialization.Schema<
  PronunciationDictionaryPhonemeRuleResponseModel.Raw,
  ElevenLabs.PronunciationDictionaryPhonemeRuleResponseModel
> = pronunciationDictionaryPhonemeRuleResponseModelResponse;

export declare namespace PronunciationDictionaryPhonemeRuleResponseModel {
  export interface Raw {
    string_to_replace: string;
    case_sensitive?: boolean | null;
    word_boundaries?: boolean | null;
    phoneme: string;
    alphabet: string;
  }
}
