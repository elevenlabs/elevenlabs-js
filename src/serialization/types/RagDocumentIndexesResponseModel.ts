import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragDocumentIndexesResponseModelRequest,
  ragDocumentIndexesResponseModelResponse,
} from '../../api/types/RagDocumentIndexesResponseModel';
import type { RagDocumentIndexResponseModel } from './RagDocumentIndexResponseModel';

export const RagDocumentIndexesResponseModel: core.serialization.Schema<
  RagDocumentIndexesResponseModel.Raw,
  ElevenLabs.RagDocumentIndexesResponseModel
> = ragDocumentIndexesResponseModelResponse;

export declare namespace RagDocumentIndexesResponseModel {
  export interface Raw {
    indexes: RagDocumentIndexResponseModel.Raw[];
  }
}
