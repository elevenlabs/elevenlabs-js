import * as core from '../../core';
import {
  WorkflowToolEdgeStepModel as _WorkflowToolEdgeStepModel,
  workflowToolEdgeStepModel,
} from './WorkflowToolEdgeStepModel';
import {
  WorkflowToolNestedToolsStepModelOutput as _WorkflowToolNestedToolsStepModelOutput,
  workflowToolNestedToolsStepModelOutput,
} from './WorkflowToolNestedToolsStepModelOutput';
import {
  WorkflowToolMaxIterationsExceededStepModel as _WorkflowToolMaxIterationsExceededStepModel,
  workflowToolMaxIterationsExceededStepModel,
} from './WorkflowToolMaxIterationsExceededStepModel';

export type WorkflowToolResponseModelOutputStepsItem =
  | WorkflowToolResponseModelOutputStepsItem.Edge
  | WorkflowToolResponseModelOutputStepsItem.NestedTools
  | WorkflowToolResponseModelOutputStepsItem.MaxIterationsExceeded;

export namespace WorkflowToolResponseModelOutputStepsItem {
  export interface Edge extends _WorkflowToolEdgeStepModel {
    type: 'edge';
  }
  export interface NestedTools extends _WorkflowToolNestedToolsStepModelOutput {
    type: 'nested_tools';
  }
  export interface MaxIterationsExceeded extends _WorkflowToolMaxIterationsExceededStepModel {
    type: 'max_iterations_exceeded';
  }
}

export const workflowToolResponseModelOutputStepsItem: core.serialization.Schema<
  any,
  WorkflowToolResponseModelOutputStepsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  edge: core.serialization.lazyObject(
    () => workflowToolEdgeStepModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  nested_tools: core.serialization.lazyObject(
    () =>
      workflowToolNestedToolsStepModelOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  max_iterations_exceeded: core.serialization.lazyObject(
    () =>
      workflowToolMaxIterationsExceededStepModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const workflowToolResponseModelOutputStepsItemResponse =
  workflowToolResponseModelOutputStepsItem;
export const workflowToolResponseModelOutputStepsItemRequest =
  workflowToolResponseModelOutputStepsItem;
