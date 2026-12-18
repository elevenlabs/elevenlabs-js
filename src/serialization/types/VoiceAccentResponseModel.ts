import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceAccentResponseModelRequest,
  voiceAccentResponseModelResponse,
} from '../../api/types/VoiceAccentResponseModel';

export const VoiceAccentResponseModel: core.serialization.Schema<
  VoiceAccentResponseModel.Raw,
  ElevenLabs.VoiceAccentResponseModel
> = voiceAccentResponseModelResponse;

export declare namespace VoiceAccentResponseModel {
  export interface Raw {
    accent: string;
    language: string;
    code: string;
    name: string;
  }
}
