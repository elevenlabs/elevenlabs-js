import * as core from '../../core';
import {
  RagIndexOverviewEmbeddingModelResponseModel,
  ragIndexOverviewEmbeddingModelResponseModel,
} from './RagIndexOverviewEmbeddingModelResponseModel';

export interface RagIndexOverviewResponseModel {
  totalUsedBytes: number;
  totalMaxBytes: number;
  models: RagIndexOverviewEmbeddingModelResponseModel[];
}
/**
 * zurg schema for the RagIndexOverviewResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragIndexOverviewResponseModel: core.serialization.Schema<
  any,
  RagIndexOverviewResponseModel
> = core.serialization.object({
  totalUsedBytes: core.serialization.property('total_used_bytes', core.serialization.number()),
  totalMaxBytes: core.serialization.property('total_max_bytes', core.serialization.number()),
  models: core.serialization.list(
    core.serialization.lazy(() => ragIndexOverviewEmbeddingModelResponseModel),
  ),
});
export const ragIndexOverviewResponseModelResponse = ragIndexOverviewResponseModel;
export const ragIndexOverviewResponseModelRequest = ragIndexOverviewResponseModel;
