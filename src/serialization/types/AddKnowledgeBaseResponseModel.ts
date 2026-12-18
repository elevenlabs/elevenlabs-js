import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addKnowledgeBaseResponseModelRequest,
  addKnowledgeBaseResponseModelResponse,
} from '../../api/types/AddKnowledgeBaseResponseModel';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';

export const AddKnowledgeBaseResponseModel: core.serialization.Schema<
  AddKnowledgeBaseResponseModel.Raw,
  ElevenLabs.AddKnowledgeBaseResponseModel
> = addKnowledgeBaseResponseModelResponse;

export declare namespace AddKnowledgeBaseResponseModel {
  export interface Raw {
    id: string;
    name: string;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
  }
}
