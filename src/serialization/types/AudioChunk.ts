import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioChunkRequest, audioChunkResponse } from '../../api/types/AudioChunk';
import type { AudioChunkAlignment } from './AudioChunkAlignment';
import type { AudioChunkNormalizedAlignment } from './AudioChunkNormalizedAlignment';

export const AudioChunk: core.serialization.Schema<AudioChunk.Raw, ElevenLabs.AudioChunk> =
  audioChunkResponse;

export declare namespace AudioChunk {
  export interface Raw {
    audio?: string | null;
    alignment?: AudioChunkAlignment.Raw | null;
    normalized_alignment?: AudioChunkNormalizedAlignment.Raw | null;
  }
}
