import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateDocumentChunkingOverrideResponseModelRequest,
  updateDocumentChunkingOverrideResponseModelResponse,
} from '../../api/types/UpdateDocumentChunkingOverrideResponseModel';
import type { ChunkingOverride } from './ChunkingOverride';

export const UpdateDocumentChunkingOverrideResponseModel: core.serialization.Schema<
  UpdateDocumentChunkingOverrideResponseModel.Raw,
  ElevenLabs.UpdateDocumentChunkingOverrideResponseModel
> = updateDocumentChunkingOverrideResponseModelResponse;

export declare namespace UpdateDocumentChunkingOverrideResponseModel {
  export interface Raw {
    id: string;
    chunking_override: ChunkingOverride.Raw | null;
    reindex_queued: boolean;
  }
}
