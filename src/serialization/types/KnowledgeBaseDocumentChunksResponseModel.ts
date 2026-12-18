import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseDocumentChunksResponseModelRequest,
  knowledgeBaseDocumentChunksResponseModelResponse,
} from '../../api/types/KnowledgeBaseDocumentChunksResponseModel';
import type { KnowledgeBaseDocumentChunkResponseModel } from './KnowledgeBaseDocumentChunkResponseModel';

export const KnowledgeBaseDocumentChunksResponseModel: core.serialization.Schema<
  KnowledgeBaseDocumentChunksResponseModel.Raw,
  ElevenLabs.KnowledgeBaseDocumentChunksResponseModel
> = knowledgeBaseDocumentChunksResponseModelResponse;

export declare namespace KnowledgeBaseDocumentChunksResponseModel {
  export interface Raw {
    chunks: KnowledgeBaseDocumentChunkResponseModel.Raw[];
    next_cursor?: string | null;
  }
}
