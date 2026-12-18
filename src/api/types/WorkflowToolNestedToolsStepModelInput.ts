import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallCommonModelInput,
  conversationHistoryTranscriptToolCallCommonModelInput,
} from './ConversationHistoryTranscriptToolCallCommonModelInput';
import {
  WorkflowToolNestedToolsStepModelInputResultsItem,
  workflowToolNestedToolsStepModelInputResultsItem,
} from './WorkflowToolNestedToolsStepModelInputResultsItem';

export interface WorkflowToolNestedToolsStepModelInput {
  stepLatencySecs: number;
  nodeId: string;
  requests: ConversationHistoryTranscriptToolCallCommonModelInput[];
  results: WorkflowToolNestedToolsStepModelInputResultsItem[];
  isSuccessful: boolean;
}
const _workflowToolNestedToolsStepModelInput = core.serialization.object({
  stepLatencySecs: core.serialization.property('step_latency_secs', core.serialization.number()),
  nodeId: core.serialization.property('node_id', core.serialization.string()),
  requests: core.serialization.list(
    core.serialization.lazy(() => conversationHistoryTranscriptToolCallCommonModelInput),
  ),
  isSuccessful: core.serialization.property('is_successful', core.serialization.boolean()),
});
export const workflowToolNestedToolsStepModelInput: core.serialization.Schema<
  any,
  WorkflowToolNestedToolsStepModelInput
> = core.serialization.lazyObject(() =>
  _workflowToolNestedToolsStepModelInput.extend(
    core.serialization.object({
      results: core.serialization.list(
        core.serialization.lazy(() => workflowToolNestedToolsStepModelInputResultsItem),
      ),
    }),
  ),
);
export const workflowToolNestedToolsStepModelInputResponse = workflowToolNestedToolsStepModelInput;
export const workflowToolNestedToolsStepModelInputRequest = workflowToolNestedToolsStepModelInput;
