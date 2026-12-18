import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioResponseRequest, audioResponseResponse } from '../../api/types/AudioResponse';
import type { AudioResponseAudioEvent } from './AudioResponseAudioEvent';
import type { AudioResponseType } from './AudioResponseType';

export const AudioResponse: core.serialization.Schema<AudioResponse.Raw, ElevenLabs.AudioResponse> =
  audioResponseResponse;

export declare namespace AudioResponse {
  export interface Raw {
    audio_event: AudioResponseAudioEvent.Raw;
    type?: AudioResponseType.Raw | null;
  }
}
