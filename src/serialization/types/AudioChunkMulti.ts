import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioChunkMultiRequest, audioChunkMultiResponse } from '../../api/types/AudioChunkMulti';
import type { AudioChunkMultiAlignment } from './AudioChunkMultiAlignment';
import type { AudioChunkMultiNormalizedAlignment } from './AudioChunkMultiNormalizedAlignment';

export const AudioChunkMulti: core.serialization.Schema<
  AudioChunkMulti.Raw,
  ElevenLabs.AudioChunkMulti
> = audioChunkMultiResponse;

export declare namespace AudioChunkMulti {
  export interface Raw {
    audio?: string | null;
    alignment?: AudioChunkMultiAlignment.Raw | null;
    normalized_alignment?: AudioChunkMultiNormalizedAlignment.Raw | null;
    context_id?: string | null;
  }
}
