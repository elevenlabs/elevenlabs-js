import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getOrCreateRagIndexRequestModelRequest,
  getOrCreateRagIndexRequestModelResponse,
} from '../../api/types/GetOrCreateRagIndexRequestModel';
import type { EmbeddingModelEnum } from './EmbeddingModelEnum';

export const GetOrCreateRagIndexRequestModel: core.serialization.Schema<
  GetOrCreateRagIndexRequestModel.Raw,
  ElevenLabs.GetOrCreateRagIndexRequestModel
> = getOrCreateRagIndexRequestModelResponse;

export declare namespace GetOrCreateRagIndexRequestModel {
  export interface Raw {
    document_id: string;
    create_if_missing: boolean;
    model: EmbeddingModelEnum.Raw;
  }
}
