import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseDocumentChunkResponseModelRequest,
  knowledgeBaseDocumentChunkResponseModelResponse,
} from '../../api/types/KnowledgeBaseDocumentChunkResponseModel';

export const KnowledgeBaseDocumentChunkResponseModel: core.serialization.Schema<
  KnowledgeBaseDocumentChunkResponseModel.Raw,
  ElevenLabs.KnowledgeBaseDocumentChunkResponseModel
> = knowledgeBaseDocumentChunkResponseModelResponse;

export declare namespace KnowledgeBaseDocumentChunkResponseModel {
  export interface Raw {
    id: string;
    name: string;
    content: string;
  }
}
