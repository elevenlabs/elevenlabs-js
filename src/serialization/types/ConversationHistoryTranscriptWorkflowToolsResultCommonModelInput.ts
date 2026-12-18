import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptWorkflowToolsResultCommonModelInputRequest,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelInputResponse,
} from '../../api/types/ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';
import type { WorkflowToolResponseModelInput } from './WorkflowToolResponseModelInput';

export const ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput: core.serialization.Schema<
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput
> = conversationHistoryTranscriptWorkflowToolsResultCommonModelInputResponse;

export declare namespace ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput {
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
    type: ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType.Raw;
    result?: WorkflowToolResponseModelInput.Raw | null;
  }
}
