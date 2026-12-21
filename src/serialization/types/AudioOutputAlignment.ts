import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOutputAlignmentRequest,
  audioOutputAlignmentResponse,
} from '../../api/types/AudioOutputAlignment';

export const AudioOutputAlignment: core.serialization.Schema<
  AudioOutputAlignment.Raw,
  ElevenLabs.AudioOutputAlignment
> = audioOutputAlignmentResponse;

export declare namespace AudioOutputAlignment {
  export interface Raw {
    chars: string[];
    char_start_times_ms: number[];
    char_durations_ms: number[];
  }
}
