import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chunkingOverrideRequest,
  chunkingOverrideResponse,
} from '../../api/types/ChunkingOverride';

export const ChunkingOverride: core.serialization.Schema<
  ChunkingOverride.Raw,
  ElevenLabs.ChunkingOverride
> = chunkingOverrideResponse;

export declare namespace ChunkingOverride {
  export interface Raw {
    max_chunk_size: number | null;
    overlap_percentage: number | null;
    custom_separators: string[] | null;
  }
}
