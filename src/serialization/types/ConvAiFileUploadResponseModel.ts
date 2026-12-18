import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiFileUploadResponseModelRequest,
  convAiFileUploadResponseModelResponse,
} from '../../api/types/ConvAiFileUploadResponseModel';

export const ConvAiFileUploadResponseModel: core.serialization.Schema<
  ConvAiFileUploadResponseModel.Raw,
  ElevenLabs.ConvAiFileUploadResponseModel
> = convAiFileUploadResponseModelResponse;

export declare namespace ConvAiFileUploadResponseModel {
  export interface Raw {
    file_id: string;
  }
}
