import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseRagToolResultModelRequest,
  knowledgeBaseRagToolResultModelResponse,
} from '../../api/types/KnowledgeBaseRagToolResultModel';
import type { KnowledgeBaseRagChunkModel } from './KnowledgeBaseRagChunkModel';
import type { KnowledgeBaseRagToolStatus } from './KnowledgeBaseRagToolStatus';

export const KnowledgeBaseRagToolResultModel: core.serialization.Schema<
  KnowledgeBaseRagToolResultModel.Raw,
  ElevenLabs.KnowledgeBaseRagToolResultModel
> = knowledgeBaseRagToolResultModelResponse;

export declare namespace KnowledgeBaseRagToolResultModel {
  export interface Raw {
    status?: KnowledgeBaseRagToolStatus.Raw | null;
    chunk_count?: number | null;
    message?: string | null;
    chunks?: KnowledgeBaseRagChunkModel.Raw[] | null;
  }
}
