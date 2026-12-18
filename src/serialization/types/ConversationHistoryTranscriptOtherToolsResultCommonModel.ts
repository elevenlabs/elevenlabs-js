import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptOtherToolsResultCommonModelRequest,
  conversationHistoryTranscriptOtherToolsResultCommonModelResponse,
} from '../../api/types/ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModelType } from './ConversationHistoryTranscriptOtherToolsResultCommonModelType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';

export const ConversationHistoryTranscriptOtherToolsResultCommonModel: core.serialization.Schema<
  ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw,
  ElevenLabs.ConversationHistoryTranscriptOtherToolsResultCommonModel
> = conversationHistoryTranscriptOtherToolsResultCommonModelResponse;

export declare namespace ConversationHistoryTranscriptOtherToolsResultCommonModel {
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
    type?: ConversationHistoryTranscriptOtherToolsResultCommonModelType.Raw | null;
  }
}
