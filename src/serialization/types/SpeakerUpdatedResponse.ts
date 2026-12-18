import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speakerUpdatedResponseRequest,
  speakerUpdatedResponseResponse,
} from '../../api/types/SpeakerUpdatedResponse';

export const SpeakerUpdatedResponse: core.serialization.Schema<
  SpeakerUpdatedResponse.Raw,
  ElevenLabs.SpeakerUpdatedResponse
> = speakerUpdatedResponseResponse;

export declare namespace SpeakerUpdatedResponse {
  export interface Raw {
    version: number;
  }
}
