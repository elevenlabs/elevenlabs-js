import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteChapterResponseModelRequest,
  deleteChapterResponseModelResponse,
} from '../../api/types/DeleteChapterResponseModel';

export const DeleteChapterResponseModel: core.serialization.Schema<
  DeleteChapterResponseModel.Raw,
  ElevenLabs.DeleteChapterResponseModel
> = deleteChapterResponseModelResponse;

export declare namespace DeleteChapterResponseModel {
  export interface Raw {
    status: string;
  }
}
