import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseContentSearchResponseModelRequest,
  knowledgeBaseContentSearchResponseModelResponse,
} from '../../api/types/KnowledgeBaseContentSearchResponseModel';
import type { KnowledgeBaseContentSearchResult } from './KnowledgeBaseContentSearchResult';

export const KnowledgeBaseContentSearchResponseModel: core.serialization.Schema<
  KnowledgeBaseContentSearchResponseModel.Raw,
  ElevenLabs.KnowledgeBaseContentSearchResponseModel
> = knowledgeBaseContentSearchResponseModelResponse;

export declare namespace KnowledgeBaseContentSearchResponseModel {
  export interface Raw {
    results: KnowledgeBaseContentSearchResult.Raw[];
    next_cursor?: string | null;
  }
}
