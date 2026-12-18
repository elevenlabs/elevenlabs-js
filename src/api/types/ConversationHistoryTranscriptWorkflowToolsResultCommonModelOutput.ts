import * as core from '../../core';
import {
  DynamicVariableUpdateCommonModel,
  dynamicVariableUpdateCommonModel,
} from './DynamicVariableUpdateCommonModel';
import {
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType,
} from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType';
import {
  WorkflowToolResponseModelOutput,
  workflowToolResponseModelOutput,
} from './WorkflowToolResponseModelOutput';

export interface ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput {
  requestId: string;
  toolName: string;
  /** ID of the tool that produced this result: a workspace tool ID, 'mcp:<server_id>:<tool_name>' for MCP tools, or '__system_<tool_name>' for system tools. Not set for conversations recorded before tool IDs were tracked. */
  toolId?: string;
  resultValue: string;
  isError: boolean;
  isBlocked?: boolean;
  toolHasBeenCalled: boolean;
  toolLatencySecs?: number;
  errorType?: string;
  rawErrorMessage?: string;
  dynamicVariableUpdates?: DynamicVariableUpdateCommonModel[];
  type: ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType;
  result?: WorkflowToolResponseModelOutput;
}
const _conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput =
  core.serialization.object({
    requestId: core.serialization.property('request_id', core.serialization.string()),
    toolName: core.serialization.property('tool_name', core.serialization.string()),
    toolId: core.serialization.property('tool_id', core.serialization.string().optional()),
    resultValue: core.serialization.property('result_value', core.serialization.string()),
    isError: core.serialization.property('is_error', core.serialization.boolean()),
    isBlocked: core.serialization.property('is_blocked', core.serialization.boolean().optional()),
    toolHasBeenCalled: core.serialization.property(
      'tool_has_been_called',
      core.serialization.boolean(),
    ),
    toolLatencySecs: core.serialization.property(
      'tool_latency_secs',
      core.serialization.number().optional(),
    ),
    errorType: core.serialization.property('error_type', core.serialization.string().optional()),
    rawErrorMessage: core.serialization.property(
      'raw_error_message',
      core.serialization.string().optional(),
    ),
    dynamicVariableUpdates: core.serialization.property(
      'dynamic_variable_updates',
      core.serialization
        .list(core.serialization.lazy(() => dynamicVariableUpdateCommonModel))
        .optional(),
    ),
    type: core.serialization.lazy(
      () => conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType,
    ),
  });
export const conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput
> = core.serialization.lazyObject(() =>
  _conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput.extend(
    core.serialization.object({
      result: core.serialization.lazy(() => workflowToolResponseModelOutput).optional(),
    }),
  ),
);
export const conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputResponse =
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput;
export const conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputRequest =
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput;
