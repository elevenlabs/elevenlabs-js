import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseDeletedResponseModelRequest,
  knowledgeBaseDeletedResponseModelResponse,
} from '../../api/types/KnowledgeBaseDeletedResponseModel';

export const KnowledgeBaseDeletedResponseModel: core.serialization.Schema<
  KnowledgeBaseDeletedResponseModel.Raw,
  ElevenLabs.KnowledgeBaseDeletedResponseModel
> = knowledgeBaseDeletedResponseModelResponse;

export declare namespace KnowledgeBaseDeletedResponseModel {
  export interface Raw {
    id: string;
  }
}
