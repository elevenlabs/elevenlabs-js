import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryPhonemeRuleRequestModelRequest,
  pronunciationDictionaryPhonemeRuleRequestModelResponse,
} from '../../api/types/PronunciationDictionaryPhonemeRuleRequestModel';

export const PronunciationDictionaryPhonemeRuleRequestModel: core.serialization.Schema<
  PronunciationDictionaryPhonemeRuleRequestModel.Raw,
  ElevenLabs.PronunciationDictionaryPhonemeRuleRequestModel
> = pronunciationDictionaryPhonemeRuleRequestModelResponse;

export declare namespace PronunciationDictionaryPhonemeRuleRequestModel {
  export interface Raw {
    string_to_replace: string;
    case_sensitive?: boolean | null;
    word_boundaries?: boolean | null;
    phoneme: string;
    alphabet: string;
  }
}
