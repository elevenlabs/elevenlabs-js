import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechToTextWordResponseModelRequest,
  speechToTextWordResponseModelResponse,
} from '../../api/types/SpeechToTextWordResponseModel';
import type { SpeechToTextCharacterResponseModel } from './SpeechToTextCharacterResponseModel';
import type { SpeechToTextWordResponseModelType } from './SpeechToTextWordResponseModelType';

export const SpeechToTextWordResponseModel: core.serialization.Schema<
  SpeechToTextWordResponseModel.Raw,
  ElevenLabs.SpeechToTextWordResponseModel
> = speechToTextWordResponseModelResponse;

export declare namespace SpeechToTextWordResponseModel {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
    type: SpeechToTextWordResponseModelType.Raw;
    speaker_id?: string | null;
    logprob: number;
    characters?: SpeechToTextCharacterResponseModel.Raw[] | null;
    channel_index?: number | null;
  }
}
