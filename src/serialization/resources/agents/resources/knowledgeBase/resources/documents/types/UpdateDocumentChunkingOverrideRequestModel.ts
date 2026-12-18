import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  updateDocumentChunkingOverrideRequestModelRequest,
  updateDocumentChunkingOverrideRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/UpdateDocumentChunkingOverrideRequestModel';
import type { ChunkingOverrideRequestModel } from '../../../../../../../types/ChunkingOverrideRequestModel';

export const UpdateDocumentChunkingOverrideRequestModel: core.serialization.Schema<
  UpdateDocumentChunkingOverrideRequestModel.Raw,
  ElevenLabs.agents.knowledgeBase.documents.UpdateDocumentChunkingOverrideRequestModel
> = updateDocumentChunkingOverrideRequestModelResponse;

export declare namespace UpdateDocumentChunkingOverrideRequestModel {
  export interface Raw {
    chunking_override: ChunkingOverrideRequestModel.Raw | null;
  }
}
