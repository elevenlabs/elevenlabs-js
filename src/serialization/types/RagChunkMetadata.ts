import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragChunkMetadataRequest,
  ragChunkMetadataResponse,
} from '../../api/types/RagChunkMetadata';

export const RagChunkMetadata: core.serialization.Schema<
  RagChunkMetadata.Raw,
  ElevenLabs.RagChunkMetadata
> = ragChunkMetadataResponse;

export declare namespace RagChunkMetadata {
  export interface Raw {
    document_id: string;
    chunk_id: string;
    vector_distance: number;
  }
}
