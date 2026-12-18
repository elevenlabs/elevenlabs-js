import * as core from '../../core';
import { EmbeddingModelEnum, embeddingModelEnum } from './EmbeddingModelEnum';

export interface RagIndexOverviewEmbeddingModelResponseModel {
  model: EmbeddingModelEnum;
  usedBytes: number;
}
/**
 * zurg schema for the RagIndexOverviewEmbeddingModelResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragIndexOverviewEmbeddingModelResponseModel: core.serialization.Schema<
  any,
  RagIndexOverviewEmbeddingModelResponseModel
> = core.serialization.object({
  model: core.serialization.lazy(() => embeddingModelEnum),
  usedBytes: core.serialization.property('used_bytes', core.serialization.number()),
});
export const ragIndexOverviewEmbeddingModelResponseModelResponse =
  ragIndexOverviewEmbeddingModelResponseModel;
export const ragIndexOverviewEmbeddingModelResponseModelRequest =
  ragIndexOverviewEmbeddingModelResponseModel;
