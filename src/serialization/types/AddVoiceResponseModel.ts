import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addVoiceResponseModelRequest,
  addVoiceResponseModelResponse,
} from '../../api/types/AddVoiceResponseModel';

export const AddVoiceResponseModel: core.serialization.Schema<
  AddVoiceResponseModel.Raw,
  ElevenLabs.AddVoiceResponseModel
> = addVoiceResponseModelResponse;

export declare namespace AddVoiceResponseModel {
  export interface Raw {
    voice_id: string;
  }
}
