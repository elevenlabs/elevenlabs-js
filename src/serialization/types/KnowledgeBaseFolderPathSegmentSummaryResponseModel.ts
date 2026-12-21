import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseFolderPathSegmentSummaryResponseModelRequest,
  knowledgeBaseFolderPathSegmentSummaryResponseModelResponse,
} from '../../api/types/KnowledgeBaseFolderPathSegmentSummaryResponseModel';

export const KnowledgeBaseFolderPathSegmentSummaryResponseModel: core.serialization.Schema<
  KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw,
  ElevenLabs.KnowledgeBaseFolderPathSegmentSummaryResponseModel
> = knowledgeBaseFolderPathSegmentSummaryResponseModelResponse;

export declare namespace KnowledgeBaseFolderPathSegmentSummaryResponseModel {
  export interface Raw {
    id: string;
  }
}
