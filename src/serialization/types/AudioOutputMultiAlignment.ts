import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOutputMultiAlignmentRequest,
  audioOutputMultiAlignmentResponse,
} from '../../api/types/AudioOutputMultiAlignment';

export const AudioOutputMultiAlignment: core.serialization.Schema<
  AudioOutputMultiAlignment.Raw,
  ElevenLabs.AudioOutputMultiAlignment
> = audioOutputMultiAlignmentResponse;

export declare namespace AudioOutputMultiAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
