import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptSystemToolResultCommonModelInputRequest,
  conversationHistoryTranscriptSystemToolResultCommonModelInputResponse,
} from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelInput';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelInputResult } from './ConversationHistoryTranscriptSystemToolResultCommonModelInputResult';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelInputType } from './ConversationHistoryTranscriptSystemToolResultCommonModelInputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';

export const ConversationHistoryTranscriptSystemToolResultCommonModelInput: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelInput
> = conversationHistoryTranscriptSystemToolResultCommonModelInputResponse;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelInput {
  export interface Raw {
    request_id: string;
    tool_name: string;
    tool_id?: string | null;
    result_value: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    tool_has_been_called: boolean;
    tool_latency_secs?: number | null;
    error_type?: string | null;
    raw_error_message?: string | null;
    dynamic_variable_updates?: DynamicVariableUpdateCommonModel.Raw[] | null;
    type: ConversationHistoryTranscriptSystemToolResultCommonModelInputType.Raw;
    result?: ConversationHistoryTranscriptSystemToolResultCommonModelInputResult.Raw | null;
  }
}
