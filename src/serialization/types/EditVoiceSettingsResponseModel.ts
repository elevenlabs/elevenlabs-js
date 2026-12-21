import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editVoiceSettingsResponseModelRequest,
  editVoiceSettingsResponseModelResponse,
} from '../../api/types/EditVoiceSettingsResponseModel';

export const EditVoiceSettingsResponseModel: core.serialization.Schema<
  EditVoiceSettingsResponseModel.Raw,
  ElevenLabs.EditVoiceSettingsResponseModel
> = editVoiceSettingsResponseModelResponse;

export declare namespace EditVoiceSettingsResponseModel {
  export interface Raw {
    status: string;
  }
}
