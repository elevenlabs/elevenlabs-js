import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolMaxIterationsExceededStepModelRequest,
  workflowToolMaxIterationsExceededStepModelResponse,
} from '../../api/types/WorkflowToolMaxIterationsExceededStepModel';

export const WorkflowToolMaxIterationsExceededStepModel: core.serialization.Schema<
  WorkflowToolMaxIterationsExceededStepModel.Raw,
  ElevenLabs.WorkflowToolMaxIterationsExceededStepModel
> = workflowToolMaxIterationsExceededStepModelResponse;

export declare namespace WorkflowToolMaxIterationsExceededStepModel {
  export interface Raw {
    step_latency_secs: number;
    max_iterations: number;
  }
}
