import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteDubbingResponseModelRequest,
  deleteDubbingResponseModelResponse,
} from '../../api/types/DeleteDubbingResponseModel';

export const DeleteDubbingResponseModel: core.serialization.Schema<
  DeleteDubbingResponseModel.Raw,
  ElevenLabs.DeleteDubbingResponseModel
> = deleteDubbingResponseModelResponse;

export declare namespace DeleteDubbingResponseModel {
  export interface Raw {
    status: string;
  }
}
