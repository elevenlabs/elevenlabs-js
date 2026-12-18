import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSimulatedChatTestResponseModelRequest,
  agentSimulatedChatTestResponseModelResponse,
} from '../../api/types/AgentSimulatedChatTestResponseModel';
import type { ConversationHistoryAnalysisCommonModel } from './ConversationHistoryAnalysisCommonModel';
import type { ConversationHistoryTranscriptResponseModel } from './ConversationHistoryTranscriptResponseModel';

export const AgentSimulatedChatTestResponseModel: core.serialization.Schema<
  AgentSimulatedChatTestResponseModel.Raw,
  ElevenLabs.AgentSimulatedChatTestResponseModel
> = agentSimulatedChatTestResponseModelResponse;

export declare namespace AgentSimulatedChatTestResponseModel {
  export interface Raw {
    simulated_conversation: ConversationHistoryTranscriptResponseModel.Raw[];
    analysis: ConversationHistoryAnalysisCommonModel.Raw;
  }
}
