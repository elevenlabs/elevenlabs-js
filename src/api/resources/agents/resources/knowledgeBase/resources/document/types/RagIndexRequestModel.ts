import * as core from '../../../../../../../../core';
import {
  EmbeddingModelEnum,
  embeddingModelEnum,
} from '../../../../../../../types/EmbeddingModelEnum';

export interface RagIndexRequestModel {
  model: EmbeddingModelEnum;
}
/**
 * zurg schema for the RagIndexRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragIndexRequestModel: core.serialization.Schema<any, RagIndexRequestModel> =
  core.serialization.object({
    model: core.serialization.lazy(() => embeddingModelEnum),
  });
export const ragIndexRequestModelResponse = ragIndexRequestModel;
export const ragIndexRequestModelRequest = ragIndexRequestModel;
