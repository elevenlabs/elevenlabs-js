import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseListResponseModelRequest,
  getKnowledgeBaseListResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseListResponseModel';
import type { GetKnowledgeBaseListResponseModelDocumentsItem } from './GetKnowledgeBaseListResponseModelDocumentsItem';

export const GetKnowledgeBaseListResponseModel: core.serialization.Schema<
  GetKnowledgeBaseListResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseListResponseModel
> = getKnowledgeBaseListResponseModelResponse;

export declare namespace GetKnowledgeBaseListResponseModel {
  export interface Raw {
    documents: GetKnowledgeBaseListResponseModelDocumentsItem.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
