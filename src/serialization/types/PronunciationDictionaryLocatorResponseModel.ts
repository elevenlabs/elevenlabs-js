import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryLocatorResponseModelRequest,
  pronunciationDictionaryLocatorResponseModelResponse,
} from '../../api/types/PronunciationDictionaryLocatorResponseModel';

export const PronunciationDictionaryLocatorResponseModel: core.serialization.Schema<
  PronunciationDictionaryLocatorResponseModel.Raw,
  ElevenLabs.PronunciationDictionaryLocatorResponseModel
> = pronunciationDictionaryLocatorResponseModelResponse;

export declare namespace PronunciationDictionaryLocatorResponseModel {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string | null;
  }
}
