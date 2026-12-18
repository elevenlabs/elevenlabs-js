import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioChunkMultiNormalizedAlignmentRequest,
  audioChunkMultiNormalizedAlignmentResponse,
} from '../../api/types/AudioChunkMultiNormalizedAlignment';

export const AudioChunkMultiNormalizedAlignment: core.serialization.Schema<
  AudioChunkMultiNormalizedAlignment.Raw,
  ElevenLabs.AudioChunkMultiNormalizedAlignment
> = audioChunkMultiNormalizedAlignmentResponse;

export declare namespace AudioChunkMultiNormalizedAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
