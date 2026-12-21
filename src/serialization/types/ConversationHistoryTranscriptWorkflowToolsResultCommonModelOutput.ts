import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';
import type { WorkflowToolResponseModelOutput } from './WorkflowToolResponseModelOutput';

export const ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput: core.serialization.Schema<
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput
> = conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse;

export declare namespace ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput {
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
    type: ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType.Raw;
    result?: WorkflowToolResponseModelOutput.Raw | null;
  }
}
