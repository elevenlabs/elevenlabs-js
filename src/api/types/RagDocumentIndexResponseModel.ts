import * as core from '../../core';
import { EmbeddingModelEnum, embeddingModelEnum } from './EmbeddingModelEnum';
import { RagIndexStatus, ragIndexStatus } from './RagIndexStatus';
import { RagDocumentIndexUsage, ragDocumentIndexUsage } from './RagDocumentIndexUsage';

export interface RagDocumentIndexResponseModel {
  id: string;
  model: EmbeddingModelEnum;
  status: RagIndexStatus;
  progressPercentage: number;
  documentModelIndexUsage: RagDocumentIndexUsage;
}
/**
 * zurg schema for the RagDocumentIndexResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragDocumentIndexResponseModel: core.serialization.Schema<
  any,
  RagDocumentIndexResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  model: core.serialization.lazy(() => embeddingModelEnum),
  status: core.serialization.lazy(() => ragIndexStatus),
  progressPercentage: core.serialization.property(
    'progress_percentage',
    core.serialization.number(),
  ),
  documentModelIndexUsage: core.serialization.property(
    'document_model_index_usage',
    core.serialization.lazy(() => ragDocumentIndexUsage),
  ),
});
export const ragDocumentIndexResponseModelResponse = ragDocumentIndexResponseModel;
export const ragDocumentIndexResponseModelRequest = ragDocumentIndexResponseModel;
