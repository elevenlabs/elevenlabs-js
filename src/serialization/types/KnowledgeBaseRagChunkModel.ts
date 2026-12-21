import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseRagChunkModelRequest,
  knowledgeBaseRagChunkModelResponse,
} from '../../api/types/KnowledgeBaseRagChunkModel';

export const KnowledgeBaseRagChunkModel: core.serialization.Schema<
  KnowledgeBaseRagChunkModel.Raw,
  ElevenLabs.KnowledgeBaseRagChunkModel
> = knowledgeBaseRagChunkModelResponse;

export declare namespace KnowledgeBaseRagChunkModel {
  export interface Raw {
    chunk_id: string;
    document_id: string;
    content: string;
  }
}
