import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speakerResponseModelRequest,
  speakerResponseModelResponse,
} from '../../api/types/SpeakerResponseModel';
import type { UtteranceResponseModel } from './UtteranceResponseModel';

export const SpeakerResponseModel: core.serialization.Schema<
  SpeakerResponseModel.Raw,
  ElevenLabs.SpeakerResponseModel
> = speakerResponseModelResponse;

export declare namespace SpeakerResponseModel {
  export interface Raw {
    speaker_id: string;
    duration_secs: number;
    utterances?: UtteranceResponseModel.Raw[] | null;
  }
}
