import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagListingEntryResponseModelRequest,
  agentKnowledgeBaseRagListingEntryResponseModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagListingEntryResponseModel';

export const AgentKnowledgeBaseRagListingEntryResponseModel: core.serialization.Schema<
  AgentKnowledgeBaseRagListingEntryResponseModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagListingEntryResponseModel
> = agentKnowledgeBaseRagListingEntryResponseModelResponse;

export declare namespace AgentKnowledgeBaseRagListingEntryResponseModel {
  export interface Raw {
    id: string;
    name: string;
    is_folder: boolean;
  }
}
