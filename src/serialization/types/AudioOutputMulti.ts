import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOutputMultiRequest,
  audioOutputMultiResponse,
} from '../../api/types/AudioOutputMulti';
import type { AudioOutputMultiAlignment } from './AudioOutputMultiAlignment';
import type { AudioOutputMultiNormalizedAlignment } from './AudioOutputMultiNormalizedAlignment';

export const AudioOutputMulti: core.serialization.Schema<
  AudioOutputMulti.Raw,
  ElevenLabs.AudioOutputMulti
> = audioOutputMultiResponse;

export declare namespace AudioOutputMulti {
  export interface Raw {
    audio: string;
    is_final?: boolean | null;
    normalized_alignment?: AudioOutputMultiNormalizedAlignment.Raw | null;
    alignment?: AudioOutputMultiAlignment.Raw | null;
    context_id?: string | null;
  }
}
