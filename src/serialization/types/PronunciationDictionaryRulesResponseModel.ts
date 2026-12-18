import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryRulesResponseModelRequest,
  pronunciationDictionaryRulesResponseModelResponse,
} from '../../api/types/PronunciationDictionaryRulesResponseModel';

export const PronunciationDictionaryRulesResponseModel: core.serialization.Schema<
  PronunciationDictionaryRulesResponseModel.Raw,
  ElevenLabs.PronunciationDictionaryRulesResponseModel
> = pronunciationDictionaryRulesResponseModelResponse;

export declare namespace PronunciationDictionaryRulesResponseModel {
  export interface Raw {
    id: string;
    version_id: string;
    version_rules_num: number;
  }
}
