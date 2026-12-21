import * as core from '../../core';
import {
  ConversationHistoryTranscriptResponseModelRole,
  conversationHistoryTranscriptResponseModelRole,
} from './ConversationHistoryTranscriptResponseModelRole';
import { AgentMetadata, agentMetadata } from './AgentMetadata';
import {
  ConversationHistoryMultivoiceMessageModel,
  conversationHistoryMultivoiceMessageModel,
} from './ConversationHistoryMultivoiceMessageModel';
import {
  ConversationHistoryTranscriptToolCallCommonModelOutput,
  conversationHistoryTranscriptToolCallCommonModelOutput,
} from './ConversationHistoryTranscriptToolCallCommonModelOutput';
import {
  ConversationHistoryTranscriptResponseModelToolResultsItem,
  conversationHistoryTranscriptResponseModelToolResultsItem,
} from './ConversationHistoryTranscriptResponseModelToolResultsItem';
import { UserFeedback, userFeedback } from './UserFeedback';
import { ConversationTurnMetrics, conversationTurnMetrics } from './ConversationTurnMetrics';
import { RagRetrievalInfo, ragRetrievalInfo } from './RagRetrievalInfo';
import { LlmUsageOutput, llmUsageOutput } from './LlmUsageOutput';
import { TranscriptPlatformEvent, transcriptPlatformEvent } from './TranscriptPlatformEvent';
import {
  ConversationReasoningModel,
  conversationReasoningModel,
} from './ConversationReasoningModel';
import { ChatSourceMedium, chatSourceMedium } from './ChatSourceMedium';
import {
  TriggeredGuardrailCommonModel,
  triggeredGuardrailCommonModel,
} from './TriggeredGuardrailCommonModel';
import {
  ConversationHistoryTranscriptFileInputResponseModel,
  conversationHistoryTranscriptFileInputResponseModel,
} from './ConversationHistoryTranscriptFileInputResponseModel';
import { ContextualUpdateInfo, contextualUpdateInfo } from './ContextualUpdateInfo';

export interface ConversationHistoryTranscriptResponseModel {
  role: ConversationHistoryTranscriptResponseModelRole;
  agentMetadata?: AgentMetadata;
  message?: string;
  multivoiceMessage?: ConversationHistoryMultivoiceMessageModel;
  toolCalls?: ConversationHistoryTranscriptToolCallCommonModelOutput[];
  toolResults?: ConversationHistoryTranscriptResponseModelToolResultsItem[];
  feedback?: UserFeedback;
  llmOverride?: string;
  producingLlm?: string;
  timeInCallSecs: number;
  conversationTurnMetrics?: ConversationTurnMetrics;
  ragRetrievalInfo?: RagRetrievalInfo;
  llmUsage?: LlmUsageOutput;
  interrupted?: boolean;
  ignoredAsBackchannel?: boolean;
  platformEvent?: TranscriptPlatformEvent;
  originalMessage?: string;
  reasoning?: ConversationReasoningModel[];
  sourceMedium?: ChatSourceMedium;
  sourceEventId?: number;
  usedStaticKbDocumentIds?: string[];
  userIdentifier?: string;
  id?: string;
  createdAtUnixMs?: number;
  triggeredGuardrails?: TriggeredGuardrailCommonModel[];
  /** Deprecated: the first attachment on this turn. Use `file_inputs` to see every attachment. */
  fileInput?: ConversationHistoryTranscriptFileInputResponseModel;
  /** All files attached to this turn, in the order the user attached them. */
  fileInputs?: ConversationHistoryTranscriptFileInputResponseModel[];
  contextualUpdateInfo?: ContextualUpdateInfo;
  reasoned?: boolean;
}
/**
 * zurg schema for the ConversationHistoryTranscriptResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptResponseModel: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptResponseModel
> = core.serialization.object({
  role: core.serialization.lazy(() => conversationHistoryTranscriptResponseModelRole),
  agentMetadata: core.serialization.property(
    'agent_metadata',
    core.serialization.lazy(() => agentMetadata).optional(),
  ),
  message: core.serialization.string().optional(),
  multivoiceMessage: core.serialization.property(
    'multivoice_message',
    core.serialization.lazy(() => conversationHistoryMultivoiceMessageModel).optional(),
  ),
  toolCalls: core.serialization.property(
    'tool_calls',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptToolCallCommonModelOutput))
      .optional(),
  ),
  toolResults: core.serialization.property(
    'tool_results',
    core.serialization
      .list(
        core.serialization.lazy(() => conversationHistoryTranscriptResponseModelToolResultsItem),
      )
      .optional(),
  ),
  feedback: core.serialization.lazy(() => userFeedback).optional(),
  llmOverride: core.serialization.property('llm_override', core.serialization.string().optional()),
  producingLlm: core.serialization.property(
    'producing_llm',
    core.serialization.string().optional(),
  ),
  timeInCallSecs: core.serialization.property('time_in_call_secs', core.serialization.number()),
  conversationTurnMetrics: core.serialization.property(
    'conversation_turn_metrics',
    core.serialization.lazy(() => conversationTurnMetrics).optional(),
  ),
  ragRetrievalInfo: core.serialization.property(
    'rag_retrieval_info',
    core.serialization.lazy(() => ragRetrievalInfo).optional(),
  ),
  llmUsage: core.serialization.property(
    'llm_usage',
    core.serialization.lazy(() => llmUsageOutput).optional(),
  ),
  interrupted: core.serialization.boolean().optional(),
  ignoredAsBackchannel: core.serialization.property(
    'ignored_as_backchannel',
    core.serialization.boolean().optional(),
  ),
  platformEvent: core.serialization.property(
    'platform_event',
    core.serialization.lazy(() => transcriptPlatformEvent).optional(),
  ),
  originalMessage: core.serialization.property(
    'original_message',
    core.serialization.string().optional(),
  ),
  reasoning: core.serialization
    .list(core.serialization.lazy(() => conversationReasoningModel))
    .optional(),
  sourceMedium: core.serialization.property(
    'source_medium',
    core.serialization.lazy(() => chatSourceMedium).optional(),
  ),
  sourceEventId: core.serialization.property(
    'source_event_id',
    core.serialization.number().optional(),
  ),
  usedStaticKbDocumentIds: core.serialization.property(
    'used_static_kb_document_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  userIdentifier: core.serialization.property(
    'user_identifier',
    core.serialization.string().optional(),
  ),
  id: core.serialization.string().optional(),
  createdAtUnixMs: core.serialization.property(
    'created_at_unix_ms',
    core.serialization.number().optional(),
  ),
  triggeredGuardrails: core.serialization.property(
    'triggered_guardrails',
    core.serialization
      .list(core.serialization.lazy(() => triggeredGuardrailCommonModel))
      .optional(),
  ),
  fileInput: core.serialization.property(
    'file_input',
    core.serialization.lazy(() => conversationHistoryTranscriptFileInputResponseModel).optional(),
  ),
  fileInputs: core.serialization.property(
    'file_inputs',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryTranscriptFileInputResponseModel))
      .optional(),
  ),
  contextualUpdateInfo: core.serialization.property(
    'contextual_update_info',
    core.serialization.lazy(() => contextualUpdateInfo).optional(),
  ),
  reasoned: core.serialization.boolean().optional(),
});
export const conversationHistoryTranscriptResponseModelResponse =
  conversationHistoryTranscriptResponseModel;
export const conversationHistoryTranscriptResponseModelRequest =
  conversationHistoryTranscriptResponseModel;
