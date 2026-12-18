import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationSummaryResponseModelRequest,
  getConversationSummaryResponseModelResponse,
} from '../../api/types/GetConversationSummaryResponseModel';
import type { ConversationSummaryMessageModel } from './ConversationSummaryMessageModel';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';
import type { GetConversationSummaryResponseModelStatus } from './GetConversationSummaryResponseModelStatus';

export const GetConversationSummaryResponseModel: core.serialization.Schema<
  GetConversationSummaryResponseModel.Raw,
  ElevenLabs.GetConversationSummaryResponseModel
> = getConversationSummaryResponseModelResponse;

export declare namespace GetConversationSummaryResponseModel {
  export interface Raw {
    conversation_id: string;
    agent_id: string;
    status: GetConversationSummaryResponseModelStatus.Raw;
    call_summary_title?: string | null;
    transcript_summary?: string | null;
    call_successful?: EvaluationSuccessResult.Raw | null;
    message_count: number;
    messages?: ConversationSummaryMessageModel.Raw[] | null;
    messages_omitted?: boolean | null;
    note: string;
  }
}
