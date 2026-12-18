import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowResultConditionModelInputRequest,
  workflowResultConditionModelInputResponse,
} from '../../api/types/WorkflowResultConditionModelInput';

export const WorkflowResultConditionModelInput: core.serialization.Schema<
  WorkflowResultConditionModelInput.Raw,
  ElevenLabs.WorkflowResultConditionModelInput
> = workflowResultConditionModelInputResponse;

export declare namespace WorkflowResultConditionModelInput {
  export interface Raw {
    label?: string | null;
    successful: boolean;
  }
}
