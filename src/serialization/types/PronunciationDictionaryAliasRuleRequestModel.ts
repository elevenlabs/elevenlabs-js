import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryAliasRuleRequestModelRequest,
  pronunciationDictionaryAliasRuleRequestModelResponse,
} from '../../api/types/PronunciationDictionaryAliasRuleRequestModel';

export const PronunciationDictionaryAliasRuleRequestModel: core.serialization.Schema<
  PronunciationDictionaryAliasRuleRequestModel.Raw,
  ElevenLabs.PronunciationDictionaryAliasRuleRequestModel
> = pronunciationDictionaryAliasRuleRequestModelResponse;

export declare namespace PronunciationDictionaryAliasRuleRequestModel {
  export interface Raw {
    string_to_replace: string;
    case_sensitive?: boolean | null;
    word_boundaries?: boolean | null;
    alias: string;
  }
}
