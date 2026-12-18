import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteVoiceResponseModelRequest,
  deleteVoiceResponseModelResponse,
} from '../../api/types/DeleteVoiceResponseModel';

export const DeleteVoiceResponseModel: core.serialization.Schema<
  DeleteVoiceResponseModel.Raw,
  ElevenLabs.DeleteVoiceResponseModel
> = deleteVoiceResponseModelResponse;

export declare namespace DeleteVoiceResponseModel {
  export interface Raw {
    status: string;
  }
}
