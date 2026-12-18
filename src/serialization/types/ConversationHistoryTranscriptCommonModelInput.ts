import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptCommonModelInputRequest,
  conversationHistoryTranscriptCommonModelInputResponse,
} from '../../api/types/ConversationHistoryTranscriptCommonModelInput';
import type { AgentMetadata } from './AgentMetadata';
import type { ChatSourceMedium } from './ChatSourceMedium';
import type { ConversationHistoryMultivoiceMessageModel } from './ConversationHistoryMultivoiceMessageModel';
import type { ConversationHistoryTranscriptCommonModelInputRole } from './ConversationHistoryTranscriptCommonModelInputRole';
import type { ConversationHistoryTranscriptCommonModelInputToolResultsItem } from './ConversationHistoryTranscriptCommonModelInputToolResultsItem';
import type { ConversationHistoryTranscriptToolCallCommonModelInput } from './ConversationHistoryTranscriptToolCallCommonModelInput';
import type { ConversationReasoningModel } from './ConversationReasoningModel';
import type { ConversationTurnMetrics } from './ConversationTurnMetrics';
import type { LlmUsageInput } from './LlmUsageInput';
import type { RagRetrievalInfo } from './RagRetrievalInfo';
import type { TranscriptPlatformEvent } from './TranscriptPlatformEvent';
import type { TriggeredGuardrailCommonModel } from './TriggeredGuardrailCommonModel';
import type { UserFeedback } from './UserFeedback';

export const ConversationHistoryTranscriptCommonModelInput: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelInput
> = conversationHistoryTranscriptCommonModelInputResponse;

export declare namespace ConversationHistoryTranscriptCommonModelInput {
  export interface Raw {
    role: ConversationHistoryTranscriptCommonModelInputRole.Raw;
    agent_metadata?: AgentMetadata.Raw | null;
    message?: string | null;
    multivoice_message?: ConversationHistoryMultivoiceMessageModel.Raw | null;
    tool_calls?: ConversationHistoryTranscriptToolCallCommonModelInput.Raw[] | null;
    tool_results?: ConversationHistoryTranscriptCommonModelInputToolResultsItem.Raw[] | null;
    feedback?: UserFeedback.Raw | null;
    llm_override?: string | null;
    producing_llm?: string | null;
    time_in_call_secs: number;
    conversation_turn_metrics?: ConversationTurnMetrics.Raw | null;
    rag_retrieval_info?: RagRetrievalInfo.Raw | null;
    llm_usage?: LlmUsageInput.Raw | null;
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
  }
}
