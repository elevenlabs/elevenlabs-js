import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationSummaryResponseModelRequest,
  conversationSummaryResponseModelResponse,
} from '../../api/types/ConversationSummaryResponseModel';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { ConversationSentimentAnalysis } from './ConversationSentimentAnalysis';
import type { ConversationSummaryResponseModelStatus } from './ConversationSummaryResponseModelStatus';
import type { EvaluationCriteriaSummaryResult } from './EvaluationCriteriaSummaryResult';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';
import type { TelephonyDirection } from './TelephonyDirection';

export const ConversationSummaryResponseModel: core.serialization.Schema<
  ConversationSummaryResponseModel.Raw,
  ElevenLabs.ConversationSummaryResponseModel
> = conversationSummaryResponseModelResponse;

export declare namespace ConversationSummaryResponseModel {
  export interface Raw {
    agent_id: string;
    branch_id?: string | null;
    version_id?: string | null;
    agent_name?: string | null;
    conversation_id: string;
    start_time_unix_secs: number;
    call_duration_secs: number;
    cost?: number | null;
    cost_fiat?: number | null;
    message_count: number;
    user_message_count?: number | null;
    agent_message_count?: number | null;
    status: ConversationSummaryResponseModelStatus.Raw;
    termination_reason?: string | null;
    call_successful: EvaluationSuccessResult.Raw;
    call_success_score?: number | null;
    transcript_summary?: string | null;
    call_summary_title?: string | null;
    main_language?: string | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    tool_names?: string[] | null;
    direction?: TelephonyDirection.Raw | null;
    user_phone_number?: string | null;
    agent_phone_number?: string | null;
    rating?: number | null;
    sentiment_analysis?: ConversationSentimentAnalysis.Raw | null;
    data_collection_results?: Record<string, unknown> | null;
    evaluation_criteria_results?: Record<string, EvaluationCriteriaSummaryResult.Raw> | null;
    tag_ids?: string[] | null;
  }
}
