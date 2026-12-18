import * as core from '../../core';
import {
  ConversationHistoryTranscriptResponseModel,
  conversationHistoryTranscriptResponseModel,
} from './ConversationHistoryTranscriptResponseModel';
import {
  ConversationHistoryAnalysisCommonModel,
  conversationHistoryAnalysisCommonModel,
} from './ConversationHistoryAnalysisCommonModel';

export interface AgentSimulatedChatTestResponseModel {
  simulatedConversation: ConversationHistoryTranscriptResponseModel[];
  analysis: ConversationHistoryAnalysisCommonModel;
}
/**
 * zurg schema for the AgentSimulatedChatTestResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSimulatedChatTestResponseModel: core.serialization.Schema<
  any,
  AgentSimulatedChatTestResponseModel
> = core.serialization.object({
  simulatedConversation: core.serialization.property(
    'simulated_conversation',
    core.serialization.list(
      core.serialization.lazy(() => conversationHistoryTranscriptResponseModel),
    ),
  ),
  analysis: core.serialization.lazy(() => conversationHistoryAnalysisCommonModel),
});
export const agentSimulatedChatTestResponseModelResponse = agentSimulatedChatTestResponseModel;
export const agentSimulatedChatTestResponseModelRequest = agentSimulatedChatTestResponseModel;
