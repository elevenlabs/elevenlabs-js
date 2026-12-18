import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolResponseModelInputStepsItemRequest,
  workflowToolResponseModelInputStepsItemResponse,
} from '../../api/types/WorkflowToolResponseModelInputStepsItem';
import type { WorkflowToolEdgeStepModel as _WorkflowToolEdgeStepModel } from './WorkflowToolEdgeStepModel';
import type { WorkflowToolMaxIterationsExceededStepModel as _WorkflowToolMaxIterationsExceededStepModel } from './WorkflowToolMaxIterationsExceededStepModel';
import type { WorkflowToolNestedToolsStepModelInput as _WorkflowToolNestedToolsStepModelInput } from './WorkflowToolNestedToolsStepModelInput';

export const WorkflowToolResponseModelInputStepsItem: core.serialization.Schema<
  WorkflowToolResponseModelInputStepsItem.Raw,
  ElevenLabs.WorkflowToolResponseModelInputStepsItem
> = workflowToolResponseModelInputStepsItemResponse;

export declare namespace WorkflowToolResponseModelInputStepsItem {
  export type Raw =
    | WorkflowToolResponseModelInputStepsItem.Edge
    | WorkflowToolResponseModelInputStepsItem.NestedTools
    | WorkflowToolResponseModelInputStepsItem.MaxIterationsExceeded;

  export interface Edge extends _WorkflowToolEdgeStepModel.Raw {
    type: 'edge';
  }
  export interface NestedTools extends _WorkflowToolNestedToolsStepModelInput.Raw {
    type: 'nested_tools';
  }
  export interface MaxIterationsExceeded extends _WorkflowToolMaxIterationsExceededStepModel.Raw {
    type: 'max_iterations_exceeded';
  }
}
