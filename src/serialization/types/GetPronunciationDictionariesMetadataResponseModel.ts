import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPronunciationDictionariesMetadataResponseModelRequest,
  getPronunciationDictionariesMetadataResponseModelResponse,
} from '../../api/types/GetPronunciationDictionariesMetadataResponseModel';
import type { GetPronunciationDictionaryMetadataResponse } from './GetPronunciationDictionaryMetadataResponse';

export const GetPronunciationDictionariesMetadataResponseModel: core.serialization.Schema<
  GetPronunciationDictionariesMetadataResponseModel.Raw,
  ElevenLabs.GetPronunciationDictionariesMetadataResponseModel
> = getPronunciationDictionariesMetadataResponseModelResponse;

export declare namespace GetPronunciationDictionariesMetadataResponseModel {
  export interface Raw {
    pronunciation_dictionaries: GetPronunciationDictionaryMetadataResponse.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
