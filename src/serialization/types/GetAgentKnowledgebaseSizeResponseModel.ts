import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentKnowledgebaseSizeResponseModelRequest,
  getAgentKnowledgebaseSizeResponseModelResponse,
} from '../../api/types/GetAgentKnowledgebaseSizeResponseModel';

export const GetAgentKnowledgebaseSizeResponseModel: core.serialization.Schema<
  GetAgentKnowledgebaseSizeResponseModel.Raw,
  ElevenLabs.GetAgentKnowledgebaseSizeResponseModel
> = getAgentKnowledgebaseSizeResponseModelResponse;

export declare namespace GetAgentKnowledgebaseSizeResponseModel {
  export interface Raw {
    number_of_pages: number;
  }
}
