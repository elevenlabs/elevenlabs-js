import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptResponseModelRequest,
  conversationHistoryTranscriptResponseModelResponse,
} from '../../api/types/ConversationHistoryTranscriptResponseModel';
import type { AgentMetadata } from './AgentMetadata';
import type { ChatSourceMedium } from './ChatSourceMedium';
import type { ContextualUpdateInfo } from './ContextualUpdateInfo';
import type { ConversationHistoryMultivoiceMessageModel } from './ConversationHistoryMultivoiceMessageModel';
import type { ConversationHistoryTranscriptFileInputResponseModel } from './ConversationHistoryTranscriptFileInputResponseModel';
import type { ConversationHistoryTranscriptResponseModelRole } from './ConversationHistoryTranscriptResponseModelRole';
import type { ConversationHistoryTranscriptResponseModelToolResultsItem } from './ConversationHistoryTranscriptResponseModelToolResultsItem';
import type { ConversationHistoryTranscriptToolCallCommonModelOutput } from './ConversationHistoryTranscriptToolCallCommonModelOutput';
import type { ConversationReasoningModel } from './ConversationReasoningModel';
import type { ConversationTurnMetrics } from './ConversationTurnMetrics';
import type { LlmUsageOutput } from './LlmUsageOutput';
import type { RagRetrievalInfo } from './RagRetrievalInfo';
import type { TranscriptPlatformEvent } from './TranscriptPlatformEvent';
import type { TriggeredGuardrailCommonModel } from './TriggeredGuardrailCommonModel';
import type { UserFeedback } from './UserFeedback';

export const ConversationHistoryTranscriptResponseModel: core.serialization.Schema<
  ConversationHistoryTranscriptResponseModel.Raw,
  ElevenLabs.ConversationHistoryTranscriptResponseModel
> = conversationHistoryTranscriptResponseModelResponse;

export declare namespace ConversationHistoryTranscriptResponseModel {
  export interface Raw {
    role: ConversationHistoryTranscriptResponseModelRole.Raw;
    agent_metadata?: AgentMetadata.Raw | null;
    message?: string | null;
    multivoice_message?: ConversationHistoryMultivoiceMessageModel.Raw | null;
    tool_calls?: ConversationHistoryTranscriptToolCallCommonModelOutput.Raw[] | null;
    tool_results?: ConversationHistoryTranscriptResponseModelToolResultsItem.Raw[] | null;
    feedback?: UserFeedback.Raw | null;
    llm_override?: string | null;
    producing_llm?: string | null;
    time_in_call_secs: number;
    conversation_turn_metrics?: ConversationTurnMetrics.Raw | null;
    rag_retrieval_info?: RagRetrievalInfo.Raw | null;
    llm_usage?: LlmUsageOutput.Raw | null;
    interrupted?: boolean | null;
    ignored_as_backchannel?: boolean | null;
    platform_event?: TranscriptPlatformEvent.Raw | null;
    original_message?: string | null;
    reasoning?: ConversationReasoningModel.Raw[] | null;
    source_medium?: ChatSourceMedium.Raw | null;
    source_event_id?: number | null;
    used_static_kb_document_ids?: string[] | null;
    user_identifier?: string | null;
    id?: string | null;
    created_at_unix_ms?: number | null;
    triggered_guardrails?: TriggeredGuardrailCommonModel.Raw[] | null;
    file_input?: ConversationHistoryTranscriptFileInputResponseModel.Raw | null;
    file_inputs?: ConversationHistoryTranscriptFileInputResponseModel.Raw[] | null;
    contextual_update_info?: ContextualUpdateInfo.Raw | null;
    reasoned?: boolean | null;
  }
}
