import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragIndexOverviewResponseModelRequest,
  ragIndexOverviewResponseModelResponse,
} from '../../api/types/RagIndexOverviewResponseModel';
import type { RagIndexOverviewEmbeddingModelResponseModel } from './RagIndexOverviewEmbeddingModelResponseModel';

export const RagIndexOverviewResponseModel: core.serialization.Schema<
  RagIndexOverviewResponseModel.Raw,
  ElevenLabs.RagIndexOverviewResponseModel
> = ragIndexOverviewResponseModelResponse;

export declare namespace RagIndexOverviewResponseModel {
  export interface Raw {
    total_used_bytes: number;
    total_max_bytes: number;
    models: RagIndexOverviewEmbeddingModelResponseModel.Raw[];
  }
}
