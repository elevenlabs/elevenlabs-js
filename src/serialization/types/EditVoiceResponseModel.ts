import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editVoiceResponseModelRequest,
  editVoiceResponseModelResponse,
} from '../../api/types/EditVoiceResponseModel';

export const EditVoiceResponseModel: core.serialization.Schema<
  EditVoiceResponseModel.Raw,
  ElevenLabs.EditVoiceResponseModel
> = editVoiceResponseModelResponse;

export declare namespace EditVoiceResponseModel {
  export interface Raw {
    status: string;
  }
}
