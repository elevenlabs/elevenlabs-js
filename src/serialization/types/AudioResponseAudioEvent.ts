import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioResponseAudioEventRequest,
  audioResponseAudioEventResponse,
} from '../../api/types/AudioResponseAudioEvent';
import type { AudioResponseAudioEventAlignment } from './AudioResponseAudioEventAlignment';

export const AudioResponseAudioEvent: core.serialization.Schema<
  AudioResponseAudioEvent.Raw,
  ElevenLabs.AudioResponseAudioEvent
> = audioResponseAudioEventResponse;

export declare namespace AudioResponseAudioEvent {
  export interface Raw {
    audio_base_64: string;
    event_id: number;
    alignment?: AudioResponseAudioEventAlignment.Raw | null;
    is_final?: boolean | null;
  }
}
