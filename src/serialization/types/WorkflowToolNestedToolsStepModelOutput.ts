import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNestedToolsStepModelOutputRequest,
  workflowToolNestedToolsStepModelOutputResponse,
} from '../../api/types/WorkflowToolNestedToolsStepModelOutput';
import type { ConversationHistoryTranscriptToolCallCommonModelOutput } from './ConversationHistoryTranscriptToolCallCommonModelOutput';
import type { WorkflowToolNestedToolsStepModelOutputResultsItem } from './WorkflowToolNestedToolsStepModelOutputResultsItem';

export const WorkflowToolNestedToolsStepModelOutput: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelOutput.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelOutput
> = workflowToolNestedToolsStepModelOutputResponse;

export declare namespace WorkflowToolNestedToolsStepModelOutput {
  export interface Raw {
    step_latency_secs: number;
    node_id: string;
    requests: ConversationHistoryTranscriptToolCallCommonModelOutput.Raw[];
    results: WorkflowToolNestedToolsStepModelOutputResultsItem.Raw[];
    is_successful: boolean;
  }
}
