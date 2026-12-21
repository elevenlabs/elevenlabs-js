import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowUnconditionalModelInputRequest,
  workflowUnconditionalModelInputResponse,
} from '../../api/types/WorkflowUnconditionalModelInput';

export const WorkflowUnconditionalModelInput: core.serialization.Schema<
  WorkflowUnconditionalModelInput.Raw,
  ElevenLabs.WorkflowUnconditionalModelInput
> = workflowUnconditionalModelInputResponse;

export declare namespace WorkflowUnconditionalModelInput {
  export interface Raw {
    label?: string | null;
  }
}
