import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationResponseModelRequest,
  getConversationResponseModelResponse,
} from '../../api/types/GetConversationResponseModel';
import type { ConversationHistoryAnalysisCommonModel } from './ConversationHistoryAnalysisCommonModel';
import type { ConversationHistoryMetadataCommonModel } from './ConversationHistoryMetadataCommonModel';
import type { ConversationHistoryTranscriptResponseModel } from './ConversationHistoryTranscriptResponseModel';
import type { ConversationInitiationClientDataRequestOutput } from './ConversationInitiationClientDataRequestOutput';
import type { GetConversationResponseModelStatus } from './GetConversationResponseModelStatus';
import type { VisitedAgentRef } from './VisitedAgentRef';

export const GetConversationResponseModel: core.serialization.Schema<
  GetConversationResponseModel.Raw,
  ElevenLabs.GetConversationResponseModel
> = getConversationResponseModelResponse;

export declare namespace GetConversationResponseModel {
  export interface Raw {
    agent_id: string;
    agent_name?: string | null;
    conversation_product?: string | null;
    status: GetConversationResponseModelStatus.Raw;
    user_id?: string | null;
    branch_id?: string | null;
    version_id?: string | null;
    metadata: ConversationHistoryMetadataCommonModel.Raw;
    analysis?: ConversationHistoryAnalysisCommonModel.Raw | null;
    user_message_count?: number | null;
    agent_message_count?: number | null;
    visited_agents?: VisitedAgentRef.Raw[] | null;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestOutput.Raw | null;
    environment?: string | null;
    conversation_id: string;
    has_audio: boolean;
    has_user_audio: boolean;
    has_response_audio: boolean;
    has_auxiliary_audio: boolean;
    transcript: ConversationHistoryTranscriptResponseModel.Raw[];
    tag_ids?: string[] | null;
    otlp_traces?: Record<string, unknown> | null;
  }
}
