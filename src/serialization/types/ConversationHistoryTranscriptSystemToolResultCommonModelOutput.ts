import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptSystemToolResultCommonModelOutputRequest,
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelOutput';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult } from './ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelOutputType } from './ConversationHistoryTranscriptSystemToolResultCommonModelOutputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';

export const ConversationHistoryTranscriptSystemToolResultCommonModelOutput: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelOutput
> = conversationHistoryTranscriptSystemToolResultCommonModelOutputResponse;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelOutput {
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
    type: ConversationHistoryTranscriptSystemToolResultCommonModelOutputType.Raw;
    result?: ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.Raw | null;
  }
}
