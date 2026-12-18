import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioOutputRequest, audioOutputResponse } from '../../api/types/AudioOutput';
import type { AudioOutputAlignment } from './AudioOutputAlignment';
import type { AudioOutputNormalizedAlignment } from './AudioOutputNormalizedAlignment';

export const AudioOutput: core.serialization.Schema<AudioOutput.Raw, ElevenLabs.AudioOutput> =
  audioOutputResponse;

export declare namespace AudioOutput {
  export interface Raw {
    audio: string;
    is_final?: boolean | null;
    normalized_alignment?: AudioOutputNormalizedAlignment.Raw | null;
    alignment?: AudioOutputAlignment.Raw | null;
  }
}
