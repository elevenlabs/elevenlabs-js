import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOutputMultiNormalizedAlignmentRequest,
  audioOutputMultiNormalizedAlignmentResponse,
} from '../../api/types/AudioOutputMultiNormalizedAlignment';

export const AudioOutputMultiNormalizedAlignment: core.serialization.Schema<
  AudioOutputMultiNormalizedAlignment.Raw,
  ElevenLabs.AudioOutputMultiNormalizedAlignment
> = audioOutputMultiNormalizedAlignmentResponse;

export declare namespace AudioOutputMultiNormalizedAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
