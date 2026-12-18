import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getDocumentChunkingOverrideResponseModelRequest,
  getDocumentChunkingOverrideResponseModelResponse,
} from '../../api/types/GetDocumentChunkingOverrideResponseModel';
import type { ChunkingOverride } from './ChunkingOverride';

export const GetDocumentChunkingOverrideResponseModel: core.serialization.Schema<
  GetDocumentChunkingOverrideResponseModel.Raw,
  ElevenLabs.GetDocumentChunkingOverrideResponseModel
> = getDocumentChunkingOverrideResponseModelResponse;

export declare namespace GetDocumentChunkingOverrideResponseModel {
  export interface Raw {
    id: string;
    chunking_override: ChunkingOverride.Raw | null;
    effective_chunking_override: ChunkingOverride.Raw;
    inherited_chunking_override: ChunkingOverride.Raw;
  }
}
