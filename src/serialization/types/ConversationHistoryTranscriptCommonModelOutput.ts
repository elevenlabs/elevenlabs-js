import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptCommonModelOutputRequest,
  conversationHistoryTranscriptCommonModelOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptCommonModelOutput';
import type { AgentMetadata } from './AgentMetadata';
import type { ChatSourceMedium } from './ChatSourceMedium';
import type { ConversationHistoryMultivoiceMessageModel } from './ConversationHistoryMultivoiceMessageModel';
import type { ConversationHistoryTranscriptCommonModelOutputRole } from './ConversationHistoryTranscriptCommonModelOutputRole';
import type { ConversationHistoryTranscriptCommonModelOutputToolResultsItem } from './ConversationHistoryTranscriptCommonModelOutputToolResultsItem';
import type { ConversationHistoryTranscriptToolCallCommonModelOutput } from './ConversationHistoryTranscriptToolCallCommonModelOutput';
import type { ConversationReasoningModel } from './ConversationReasoningModel';
import type { ConversationTurnMetrics } from './ConversationTurnMetrics';
import type { LlmUsageOutput } from './LlmUsageOutput';
import type { RagRetrievalInfo } from './RagRetrievalInfo';
import type { TranscriptPlatformEvent } from './TranscriptPlatformEvent';
import type { TriggeredGuardrailCommonModel } from './TriggeredGuardrailCommonModel';
import type { UserFeedback } from './UserFeedback';

export const ConversationHistoryTranscriptCommonModelOutput: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelOutput
> = conversationHistoryTranscriptCommonModelOutputResponse;

export declare namespace ConversationHistoryTranscriptCommonModelOutput {
  export interface Raw {
    role: ConversationHistoryTranscriptCommonModelOutputRole.Raw;
    agent_metadata?: AgentMetadata.Raw | null;
    message?: string | null;
    multivoice_message?: ConversationHistoryMultivoiceMessageModel.Raw | null;
    tool_calls?: ConversationHistoryTranscriptToolCallCommonModelOutput.Raw[] | null;
    tool_results?: ConversationHistoryTranscriptCommonModelOutputToolResultsItem.Raw[] | null;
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
  }
}
