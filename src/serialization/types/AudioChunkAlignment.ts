import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioChunkAlignmentRequest,
  audioChunkAlignmentResponse,
} from '../../api/types/AudioChunkAlignment';

export const AudioChunkAlignment: core.serialization.Schema<
  AudioChunkAlignment.Raw,
  ElevenLabs.AudioChunkAlignment
> = audioChunkAlignmentResponse;

export declare namespace AudioChunkAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
