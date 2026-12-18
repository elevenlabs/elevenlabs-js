import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolResponseModelOutputStepsItemRequest,
  workflowToolResponseModelOutputStepsItemResponse,
} from '../../api/types/WorkflowToolResponseModelOutputStepsItem';
import type { WorkflowToolEdgeStepModel as _WorkflowToolEdgeStepModel } from './WorkflowToolEdgeStepModel';
import type { WorkflowToolMaxIterationsExceededStepModel as _WorkflowToolMaxIterationsExceededStepModel } from './WorkflowToolMaxIterationsExceededStepModel';
import type { WorkflowToolNestedToolsStepModelOutput as _WorkflowToolNestedToolsStepModelOutput } from './WorkflowToolNestedToolsStepModelOutput';

export const WorkflowToolResponseModelOutputStepsItem: core.serialization.Schema<
  WorkflowToolResponseModelOutputStepsItem.Raw,
  ElevenLabs.WorkflowToolResponseModelOutputStepsItem
> = workflowToolResponseModelOutputStepsItemResponse;

export declare namespace WorkflowToolResponseModelOutputStepsItem {
  export type Raw =
    | WorkflowToolResponseModelOutputStepsItem.Edge
    | WorkflowToolResponseModelOutputStepsItem.NestedTools
    | WorkflowToolResponseModelOutputStepsItem.MaxIterationsExceeded;

  export interface Edge extends _WorkflowToolEdgeStepModel.Raw {
    type: 'edge';
  }
  export interface NestedTools extends _WorkflowToolNestedToolsStepModelOutput.Raw {
    type: 'nested_tools';
  }
  export interface MaxIterationsExceeded extends _WorkflowToolMaxIterationsExceededStepModel.Raw {
    type: 'max_iterations_exceeded';
  }
}
