import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallCommonModelOutput,
  conversationHistoryTranscriptToolCallCommonModelOutput,
} from './ConversationHistoryTranscriptToolCallCommonModelOutput';
import {
  WorkflowToolNestedToolsStepModelOutputResultsItem,
  workflowToolNestedToolsStepModelOutputResultsItem,
} from './WorkflowToolNestedToolsStepModelOutputResultsItem';

export interface WorkflowToolNestedToolsStepModelOutput {
  stepLatencySecs: number;
  nodeId: string;
  requests: ConversationHistoryTranscriptToolCallCommonModelOutput[];
  results: WorkflowToolNestedToolsStepModelOutputResultsItem[];
  isSuccessful: boolean;
}
const _workflowToolNestedToolsStepModelOutput = core.serialization.object({
  stepLatencySecs: core.serialization.property('step_latency_secs', core.serialization.number()),
  nodeId: core.serialization.property('node_id', core.serialization.string()),
  requests: core.serialization.list(
    core.serialization.lazy(() => conversationHistoryTranscriptToolCallCommonModelOutput),
  ),
  isSuccessful: core.serialization.property('is_successful', core.serialization.boolean()),
});
export const workflowToolNestedToolsStepModelOutput: core.serialization.Schema<
  any,
  WorkflowToolNestedToolsStepModelOutput
> = core.serialization.lazyObject(() =>
  _workflowToolNestedToolsStepModelOutput.extend(
    core.serialization.object({
      results: core.serialization.list(
        core.serialization.lazy(() => workflowToolNestedToolsStepModelOutputResultsItem),
      ),
    }),
  ),
);
export const workflowToolNestedToolsStepModelOutputResponse =
  workflowToolNestedToolsStepModelOutput;
export const workflowToolNestedToolsStepModelOutputRequest = workflowToolNestedToolsStepModelOutput;
