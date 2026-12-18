import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioChunkMultiAlignmentRequest,
  audioChunkMultiAlignmentResponse,
} from '../../api/types/AudioChunkMultiAlignment';

export const AudioChunkMultiAlignment: core.serialization.Schema<
  AudioChunkMultiAlignment.Raw,
  ElevenLabs.AudioChunkMultiAlignment
> = audioChunkMultiAlignmentResponse;

export declare namespace AudioChunkMultiAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
