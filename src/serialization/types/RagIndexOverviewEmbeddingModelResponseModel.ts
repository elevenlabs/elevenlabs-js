import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragIndexOverviewEmbeddingModelResponseModelRequest,
  ragIndexOverviewEmbeddingModelResponseModelResponse,
} from '../../api/types/RagIndexOverviewEmbeddingModelResponseModel';
import type { EmbeddingModelEnum } from './EmbeddingModelEnum';

export const RagIndexOverviewEmbeddingModelResponseModel: core.serialization.Schema<
  RagIndexOverviewEmbeddingModelResponseModel.Raw,
  ElevenLabs.RagIndexOverviewEmbeddingModelResponseModel
> = ragIndexOverviewEmbeddingModelResponseModelResponse;

export declare namespace RagIndexOverviewEmbeddingModelResponseModel {
  export interface Raw {
    model: EmbeddingModelEnum.Raw;
    used_bytes: number;
  }
}
