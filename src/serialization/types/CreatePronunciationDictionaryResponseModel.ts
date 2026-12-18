import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createPronunciationDictionaryResponseModelRequest,
  createPronunciationDictionaryResponseModelResponse,
} from '../../api/types/CreatePronunciationDictionaryResponseModel';

export const CreatePronunciationDictionaryResponseModel: core.serialization.Schema<
  CreatePronunciationDictionaryResponseModel.Raw,
  ElevenLabs.CreatePronunciationDictionaryResponseModel
> = createPronunciationDictionaryResponseModelResponse;

export declare namespace CreatePronunciationDictionaryResponseModel {
  export interface Raw {
    status: string;
  }
}
