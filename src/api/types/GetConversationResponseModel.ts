import * as core from '../../core';
import {
  GetConversationResponseModelStatus,
  getConversationResponseModelStatus,
} from './GetConversationResponseModelStatus';
import {
  ConversationHistoryMetadataCommonModel,
  conversationHistoryMetadataCommonModel,
} from './ConversationHistoryMetadataCommonModel';
import {
  ConversationHistoryAnalysisCommonModel,
  conversationHistoryAnalysisCommonModel,
} from './ConversationHistoryAnalysisCommonModel';
import { VisitedAgentRef, visitedAgentRef } from './VisitedAgentRef';
import {
  ConversationInitiationClientDataRequestOutput,
  conversationInitiationClientDataRequestOutput,
} from './ConversationInitiationClientDataRequestOutput';
import {
  ConversationHistoryTranscriptResponseModel,
  conversationHistoryTranscriptResponseModel,
} from './ConversationHistoryTranscriptResponseModel';

export interface GetConversationResponseModel {
  agentId: string;
  agentName?: string;
  conversationProduct?: string;
  status: GetConversationResponseModelStatus;
  userId?: string;
  branchId?: string;
  /** The ID of the agent version used for this conversation */
  versionId?: string;
  metadata: ConversationHistoryMetadataCommonModel;
  analysis?: ConversationHistoryAnalysisCommonModel;
  /** Number of user transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted. */
  userMessageCount?: number;
  /** Number of agent transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted. */
  agentMessageCount?: number;
  visitedAgents?: VisitedAgentRef[];
  conversationInitiationClientData?: ConversationInitiationClientDataRequestOutput;
  environment?: string;
  conversationId: string;
  hasAudio: boolean;
  hasUserAudio: boolean;
  hasResponseAudio: boolean;
  hasAuxiliaryAudio: boolean;
  transcript: ConversationHistoryTranscriptResponseModel[];
  /** Conversation tag ids assigned to this conversation. */
  tagIds?: string[];
  /** OpenTelemetry trace payload when the request uses format=opentelemetry; otherwise omitted. */
  otlpTraces?: Record<string, unknown>;
}
/**
 * zurg schema for the GetConversationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationResponseModel: core.serialization.Schema<
  any,
  GetConversationResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  agentName: core.serialization.property('agent_name', core.serialization.string().optional()),
  conversationProduct: core.serialization.property(
    'conversation_product',
    core.serialization.string().optional(),
  ),
  status: core.serialization.lazy(() => getConversationResponseModelStatus),
  userId: core.serialization.property('user_id', core.serialization.string().optional()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
  metadata: core.serialization.lazy(() => conversationHistoryMetadataCommonModel),
  analysis: core.serialization.lazy(() => conversationHistoryAnalysisCommonModel).optional(),
  userMessageCount: core.serialization.property(
    'user_message_count',
    core.serialization.number().optional(),
  ),
  agentMessageCount: core.serialization.property(
    'agent_message_count',
    core.serialization.number().optional(),
  ),
  visitedAgents: core.serialization.property(
    'visited_agents',
    core.serialization.list(core.serialization.lazy(() => visitedAgentRef)).optional(),
  ),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestOutput).optional(),
  ),
  environment: core.serialization.string().optional(),
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  hasAudio: core.serialization.property('has_audio', core.serialization.boolean()),
  hasUserAudio: core.serialization.property('has_user_audio', core.serialization.boolean()),
  hasResponseAudio: core.serialization.property('has_response_audio', core.serialization.boolean()),
  hasAuxiliaryAudio: core.serialization.property(
    'has_auxiliary_audio',
    core.serialization.boolean(),
  ),
  transcript: core.serialization.list(
    core.serialization.lazy(() => conversationHistoryTranscriptResponseModel),
  ),
  tagIds: core.serialization.property(
    'tag_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  otlpTraces: core.serialization.property(
    'otlp_traces',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
});
export const getConversationResponseModelResponse = getConversationResponseModel;
export const getConversationResponseModelRequest = getConversationResponseModel;
