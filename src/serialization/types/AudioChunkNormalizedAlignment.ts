import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioChunkNormalizedAlignmentRequest,
  audioChunkNormalizedAlignmentResponse,
} from '../../api/types/AudioChunkNormalizedAlignment';

export const AudioChunkNormalizedAlignment: core.serialization.Schema<
  AudioChunkNormalizedAlignment.Raw,
  ElevenLabs.AudioChunkNormalizedAlignment
> = audioChunkNormalizedAlignmentResponse;

export declare namespace AudioChunkNormalizedAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
