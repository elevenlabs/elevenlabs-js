import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseSourceFileUrlResponseModelRequest,
  knowledgeBaseSourceFileUrlResponseModelResponse,
} from '../../api/types/KnowledgeBaseSourceFileUrlResponseModel';

export const KnowledgeBaseSourceFileUrlResponseModel: core.serialization.Schema<
  KnowledgeBaseSourceFileUrlResponseModel.Raw,
  ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel
> = knowledgeBaseSourceFileUrlResponseModelResponse;

export declare namespace KnowledgeBaseSourceFileUrlResponseModel {
  export interface Raw {
    signed_url: string;
  }
}
