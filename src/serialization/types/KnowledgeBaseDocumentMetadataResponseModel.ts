import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseDocumentMetadataResponseModelRequest,
  knowledgeBaseDocumentMetadataResponseModelResponse,
} from '../../api/types/KnowledgeBaseDocumentMetadataResponseModel';

export const KnowledgeBaseDocumentMetadataResponseModel: core.serialization.Schema<
  KnowledgeBaseDocumentMetadataResponseModel.Raw,
  ElevenLabs.KnowledgeBaseDocumentMetadataResponseModel
> = knowledgeBaseDocumentMetadataResponseModelResponse;

export declare namespace KnowledgeBaseDocumentMetadataResponseModel {
  export interface Raw {
    created_at_unix_secs: number;
    last_updated_at_unix_secs: number;
    size_bytes: number;
  }
}
