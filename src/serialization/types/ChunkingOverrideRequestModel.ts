import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chunkingOverrideRequestModelRequest,
  chunkingOverrideRequestModelResponse,
} from '../../api/types/ChunkingOverrideRequestModel';

export const ChunkingOverrideRequestModel: core.serialization.Schema<
  ChunkingOverrideRequestModel.Raw,
  ElevenLabs.ChunkingOverrideRequestModel
> = chunkingOverrideRequestModelResponse;

export declare namespace ChunkingOverrideRequestModel {
  export interface Raw {
    max_chunk_size?: number | null;
    overlap_percentage?: number | null;
    custom_separators?: string[] | null;
  }
}
