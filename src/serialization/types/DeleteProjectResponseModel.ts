import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteProjectResponseModelRequest,
  deleteProjectResponseModelResponse,
} from '../../api/types/DeleteProjectResponseModel';

export const DeleteProjectResponseModel: core.serialization.Schema<
  DeleteProjectResponseModel.Raw,
  ElevenLabs.DeleteProjectResponseModel
> = deleteProjectResponseModelResponse;

export declare namespace DeleteProjectResponseModel {
  export interface Raw {
    status: string;
  }
}
