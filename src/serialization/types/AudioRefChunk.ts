import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioRefChunkRequest, audioRefChunkResponse } from '../../api/types/AudioRefChunk';
import type { TimeRange } from './TimeRange';

export const AudioRefChunk: core.serialization.Schema<AudioRefChunk.Raw, ElevenLabs.AudioRefChunk> =
  audioRefChunkResponse;

export declare namespace AudioRefChunk {
  export interface Raw {
    song_id: string;
    range: TimeRange.Raw;
  }
}
