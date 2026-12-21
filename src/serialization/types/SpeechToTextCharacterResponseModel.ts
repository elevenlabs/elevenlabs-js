import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechToTextCharacterResponseModelRequest,
  speechToTextCharacterResponseModelResponse,
} from '../../api/types/SpeechToTextCharacterResponseModel';

export const SpeechToTextCharacterResponseModel: core.serialization.Schema<
  SpeechToTextCharacterResponseModel.Raw,
  ElevenLabs.SpeechToTextCharacterResponseModel
> = speechToTextCharacterResponseModelResponse;

export declare namespace SpeechToTextCharacterResponseModel {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
  }
}
