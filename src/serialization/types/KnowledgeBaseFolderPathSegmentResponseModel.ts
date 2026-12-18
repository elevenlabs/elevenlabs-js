import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseFolderPathSegmentResponseModelRequest,
  knowledgeBaseFolderPathSegmentResponseModelResponse,
} from '../../api/types/KnowledgeBaseFolderPathSegmentResponseModel';

export const KnowledgeBaseFolderPathSegmentResponseModel: core.serialization.Schema<
  KnowledgeBaseFolderPathSegmentResponseModel.Raw,
  ElevenLabs.KnowledgeBaseFolderPathSegmentResponseModel
> = knowledgeBaseFolderPathSegmentResponseModelResponse;

export declare namespace KnowledgeBaseFolderPathSegmentResponseModel {
  export interface Raw {
    id: string;
    name: string | null;
  }
}
