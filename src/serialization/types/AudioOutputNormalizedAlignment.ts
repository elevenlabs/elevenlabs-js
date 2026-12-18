import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOutputNormalizedAlignmentRequest,
  audioOutputNormalizedAlignmentResponse,
} from '../../api/types/AudioOutputNormalizedAlignment';

export const AudioOutputNormalizedAlignment: core.serialization.Schema<
  AudioOutputNormalizedAlignment.Raw,
  ElevenLabs.AudioOutputNormalizedAlignment
> = audioOutputNormalizedAlignmentResponse;

export declare namespace AudioOutputNormalizedAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
