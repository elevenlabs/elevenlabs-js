import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speakerCreatedResponseRequest,
  speakerCreatedResponseResponse,
} from '../../api/types/SpeakerCreatedResponse';

export const SpeakerCreatedResponse: core.serialization.Schema<
  SpeakerCreatedResponse.Raw,
  ElevenLabs.SpeakerCreatedResponse
> = speakerCreatedResponseResponse;

export declare namespace SpeakerCreatedResponse {
  export interface Raw {
    version: number;
    speaker_id: string;
  }
}
