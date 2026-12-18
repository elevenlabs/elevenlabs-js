import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getVoiceAccentsResponseModelRequest,
  getVoiceAccentsResponseModelResponse,
} from '../../api/types/GetVoiceAccentsResponseModel';
import type { VoiceAccentResponseModel } from './VoiceAccentResponseModel';

export const GetVoiceAccentsResponseModel: core.serialization.Schema<
  GetVoiceAccentsResponseModel.Raw,
  ElevenLabs.GetVoiceAccentsResponseModel
> = getVoiceAccentsResponseModelResponse;

export declare namespace GetVoiceAccentsResponseModel {
  export interface Raw {
    accents: VoiceAccentResponseModel.Raw[];
  }
}
