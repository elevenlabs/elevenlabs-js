import * as core from '../../core';
import {
  ConversationSummaryResponseModelStatus,
  conversationSummaryResponseModelStatus,
} from './ConversationSummaryResponseModelStatus';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from './ConversationInitiationSource';
import { TelephonyDirection, telephonyDirection } from './TelephonyDirection';
import {
  ConversationSentimentAnalysis,
  conversationSentimentAnalysis,
} from './ConversationSentimentAnalysis';
import {
  EvaluationCriteriaSummaryResult,
  evaluationCriteriaSummaryResult,
} from './EvaluationCriteriaSummaryResult';

export interface ConversationSummaryResponseModel {
  agentId: string;
  branchId?: string;
  versionId?: string;
  agentName?: string;
  conversationId: string;
  startTimeUnixSecs: number;
  callDurationSecs: number;
  /** Total cost of the conversation in credits. */
  cost?: number;
  /** Total fiat cost of the conversation in USD. `None` for conversations that predate fiat cost tracking. */
  costFiat?: number;
  /** Number of transcript turns with text; tool-only turns are not counted. */
  messageCount: number;
  /** Number of user transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted. */
  userMessageCount?: number;
  /** Number of agent transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted. */
  agentMessageCount?: number;
  status: ConversationSummaryResponseModelStatus;
  terminationReason?: string;
  callSuccessful: EvaluationSuccessResult;
  callSuccessScore?: number;
  transcriptSummary?: string;
  callSummaryTitle?: string;
  mainLanguage?: string;
  conversationInitiationSource?: ConversationInitiationSource;
  toolNames?: string[];
  direction?: TelephonyDirection;
  /** The user's phone number for a call, SMS, or WhatsApp conversation, when available. For calls, this is the inbound caller or outbound destination. */
  userPhoneNumber?: string;
  /** The agent's phone number for a call, SMS, or WhatsApp conversation, when available. */
  agentPhoneNumber?: string;
  rating?: number;
  sentimentAnalysis?: ConversationSentimentAnalysis;
  dataCollectionResults?: Record<string, unknown>;
  evaluationCriteriaResults?: Record<string, EvaluationCriteriaSummaryResult>;
  /** Conversation tag ids assigned to this conversation. */
  tagIds?: string[];
}
/**
 * zurg schema for the ConversationSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationSummaryResponseModel: core.serialization.Schema<
  any,
  ConversationSummaryResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
  agentName: core.serialization.property('agent_name', core.serialization.string().optional()),
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  startTimeUnixSecs: core.serialization.property(
    'start_time_unix_secs',
    core.serialization.number(),
  ),
  callDurationSecs: core.serialization.property('call_duration_secs', core.serialization.number()),
  cost: core.serialization.number().optional(),
  costFiat: core.serialization.property('cost_fiat', core.serialization.number().optional()),
  messageCount: core.serialization.property('message_count', core.serialization.number()),
  userMessageCount: core.serialization.property(
    'user_message_count',
    core.serialization.number().optional(),
  ),
  agentMessageCount: core.serialization.property(
    'agent_message_count',
    core.serialization.number().optional(),
  ),
  status: core.serialization.lazy(() => conversationSummaryResponseModelStatus),
  terminationReason: core.serialization.property(
    'termination_reason',
    core.serialization.string().optional(),
  ),
  callSuccessful: core.serialization.property(
    'call_successful',
    core.serialization.lazy(() => evaluationSuccessResult),
  ),
  callSuccessScore: core.serialization.property(
    'call_success_score',
    core.serialization.number().optional(),
  ),
  transcriptSummary: core.serialization.property(
    'transcript_summary',
    core.serialization.string().optional(),
  ),
  callSummaryTitle: core.serialization.property(
    'call_summary_title',
    core.serialization.string().optional(),
  ),
  mainLanguage: core.serialization.property(
    'main_language',
    core.serialization.string().optional(),
  ),
  conversationInitiationSource: core.serialization.property(
    'conversation_initiation_source',
    core.serialization.lazy(() => conversationInitiationSource).optional(),
  ),
  toolNames: core.serialization.property(
    'tool_names',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  direction: core.serialization.lazy(() => telephonyDirection).optional(),
  userPhoneNumber: core.serialization.property(
    'user_phone_number',
    core.serialization.string().optional(),
  ),
  agentPhoneNumber: core.serialization.property(
    'agent_phone_number',
    core.serialization.string().optional(),
  ),
  rating: core.serialization.number().optional(),
  sentimentAnalysis: core.serialization.property(
    'sentiment_analysis',
    core.serialization.lazy(() => conversationSentimentAnalysis).optional(),
  ),
  dataCollectionResults: core.serialization.property(
    'data_collection_results',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  evaluationCriteriaResults: core.serialization.property(
    'evaluation_criteria_results',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => evaluationCriteriaSummaryResult),
      )
      .optional(),
  ),
  tagIds: core.serialization.property(
    'tag_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const conversationSummaryResponseModelResponse = conversationSummaryResponseModel;
export const conversationSummaryResponseModelRequest = conversationSummaryResponseModel;
