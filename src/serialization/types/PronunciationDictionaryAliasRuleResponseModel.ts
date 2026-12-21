import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryAliasRuleResponseModelRequest,
  pronunciationDictionaryAliasRuleResponseModelResponse,
} from '../../api/types/PronunciationDictionaryAliasRuleResponseModel';

export const PronunciationDictionaryAliasRuleResponseModel: core.serialization.Schema<
  PronunciationDictionaryAliasRuleResponseModel.Raw,
  ElevenLabs.PronunciationDictionaryAliasRuleResponseModel
> = pronunciationDictionaryAliasRuleResponseModelResponse;

export declare namespace PronunciationDictionaryAliasRuleResponseModel {
  export interface Raw {
    string_to_replace: string;
    case_sensitive?: boolean | null;
    word_boundaries?: boolean | null;
    alias: string;
  }
}
