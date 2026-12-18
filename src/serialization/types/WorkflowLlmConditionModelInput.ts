import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowLlmConditionModelInputRequest,
  workflowLlmConditionModelInputResponse,
} from '../../api/types/WorkflowLlmConditionModelInput';

export const WorkflowLlmConditionModelInput: core.serialization.Schema<
  WorkflowLlmConditionModelInput.Raw,
  ElevenLabs.WorkflowLlmConditionModelInput
> = workflowLlmConditionModelInputResponse;

export declare namespace WorkflowLlmConditionModelInput {
  export interface Raw {
    label?: string | null;
    condition: string;
  }
}
