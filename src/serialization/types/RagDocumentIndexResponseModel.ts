import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragDocumentIndexResponseModelRequest,
  ragDocumentIndexResponseModelResponse,
} from '../../api/types/RagDocumentIndexResponseModel';
import type { EmbeddingModelEnum } from './EmbeddingModelEnum';
import type { RagDocumentIndexUsage } from './RagDocumentIndexUsage';
import type { RagIndexStatus } from './RagIndexStatus';

export const RagDocumentIndexResponseModel: core.serialization.Schema<
  RagDocumentIndexResponseModel.Raw,
  ElevenLabs.RagDocumentIndexResponseModel
> = ragDocumentIndexResponseModelResponse;

export declare namespace RagDocumentIndexResponseModel {
  export interface Raw {
    id: string;
    model: EmbeddingModelEnum.Raw;
    status: RagIndexStatus.Raw;
    progress_percentage: number;
    document_model_index_usage: RagDocumentIndexUsage.Raw;
  }
}
