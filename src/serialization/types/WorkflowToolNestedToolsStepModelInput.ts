import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNestedToolsStepModelInputRequest,
  workflowToolNestedToolsStepModelInputResponse,
} from '../../api/types/WorkflowToolNestedToolsStepModelInput';
import type { ConversationHistoryTranscriptToolCallCommonModelInput } from './ConversationHistoryTranscriptToolCallCommonModelInput';
import type { WorkflowToolNestedToolsStepModelInputResultsItem } from './WorkflowToolNestedToolsStepModelInputResultsItem';

export const WorkflowToolNestedToolsStepModelInput: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelInput.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelInput
> = workflowToolNestedToolsStepModelInputResponse;

export declare namespace WorkflowToolNestedToolsStepModelInput {
  export interface Raw {
    step_latency_secs: number;
    node_id: string;
    requests: ConversationHistoryTranscriptToolCallCommonModelInput.Raw[];
    results: WorkflowToolNestedToolsStepModelInputResultsItem.Raw[];
    is_successful: boolean;
  }
}
