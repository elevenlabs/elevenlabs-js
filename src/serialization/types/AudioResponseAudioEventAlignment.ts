import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioResponseAudioEventAlignmentRequest,
  audioResponseAudioEventAlignmentResponse,
} from '../../api/types/AudioResponseAudioEventAlignment';

export const AudioResponseAudioEventAlignment: core.serialization.Schema<
  AudioResponseAudioEventAlignment.Raw,
  ElevenLabs.AudioResponseAudioEventAlignment
> = audioResponseAudioEventAlignmentResponse;

export declare namespace AudioResponseAudioEventAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
