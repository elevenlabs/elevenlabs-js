import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convertChapterResponseModelRequest,
  convertChapterResponseModelResponse,
} from '../../api/types/ConvertChapterResponseModel';

export const ConvertChapterResponseModel: core.serialization.Schema<
  ConvertChapterResponseModel.Raw,
  ElevenLabs.ConvertChapterResponseModel
> = convertChapterResponseModelResponse;

export declare namespace ConvertChapterResponseModel {
  export interface Raw {
    status: string;
  }
}
