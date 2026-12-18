import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteVoiceSampleResponseModelRequest,
  deleteVoiceSampleResponseModelResponse,
} from '../../api/types/DeleteVoiceSampleResponseModel';

export const DeleteVoiceSampleResponseModel: core.serialization.Schema<
  DeleteVoiceSampleResponseModel.Raw,
  ElevenLabs.DeleteVoiceSampleResponseModel
> = deleteVoiceSampleResponseModelResponse;

export declare namespace DeleteVoiceSampleResponseModel {
  export interface Raw {
    status: string;
  }
}
