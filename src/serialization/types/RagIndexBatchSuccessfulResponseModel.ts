import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragIndexBatchSuccessfulResponseModelRequest,
  ragIndexBatchSuccessfulResponseModelResponse,
} from '../../api/types/RagIndexBatchSuccessfulResponseModel';
import type { RagDocumentIndexResponseModel } from './RagDocumentIndexResponseModel';
import type { RagIndexBatchSuccessfulResponseModelStatus } from './RagIndexBatchSuccessfulResponseModelStatus';

export const RagIndexBatchSuccessfulResponseModel: core.serialization.Schema<
  RagIndexBatchSuccessfulResponseModel.Raw,
  ElevenLabs.RagIndexBatchSuccessfulResponseModel
> = ragIndexBatchSuccessfulResponseModelResponse as unknown as core.serialization.Schema<
  RagIndexBatchSuccessfulResponseModel.Raw,
  ElevenLabs.RagIndexBatchSuccessfulResponseModel
>;

export declare namespace RagIndexBatchSuccessfulResponseModel {
  export interface Raw {
    status: RagIndexBatchSuccessfulResponseModelStatus.Raw;
    data: RagDocumentIndexResponseModel.Raw;
  }
}
