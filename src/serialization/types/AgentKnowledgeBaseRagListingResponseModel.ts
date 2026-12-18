import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagListingResponseModelRequest,
  agentKnowledgeBaseRagListingResponseModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagListingResponseModel';
import type { AgentKnowledgeBaseRagListingEntryResponseModel } from './AgentKnowledgeBaseRagListingEntryResponseModel';

export const AgentKnowledgeBaseRagListingResponseModel: core.serialization.Schema<
  AgentKnowledgeBaseRagListingResponseModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagListingResponseModel
> = agentKnowledgeBaseRagListingResponseModelResponse;

export declare namespace AgentKnowledgeBaseRagListingResponseModel {
  export interface Raw {
    entries: AgentKnowledgeBaseRagListingEntryResponseModel.Raw[];
    total_count: number;
  }
}
