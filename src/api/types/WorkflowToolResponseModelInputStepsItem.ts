import * as core from '../../core';
import {
  WorkflowToolEdgeStepModel as _WorkflowToolEdgeStepModel,
  workflowToolEdgeStepModel,
} from './WorkflowToolEdgeStepModel';
import {
  WorkflowToolNestedToolsStepModelInput as _WorkflowToolNestedToolsStepModelInput,
  workflowToolNestedToolsStepModelInput,
} from './WorkflowToolNestedToolsStepModelInput';
import {
  WorkflowToolMaxIterationsExceededStepModel as _WorkflowToolMaxIterationsExceededStepModel,
  workflowToolMaxIterationsExceededStepModel,
} from './WorkflowToolMaxIterationsExceededStepModel';

export type WorkflowToolResponseModelInputStepsItem =
  | WorkflowToolResponseModelInputStepsItem.Edge
  | WorkflowToolResponseModelInputStepsItem.NestedTools
  | WorkflowToolResponseModelInputStepsItem.MaxIterationsExceeded;

export namespace WorkflowToolResponseModelInputStepsItem {
  export interface Edge extends _WorkflowToolEdgeStepModel {
    type: 'edge';
  }
  export interface NestedTools extends _WorkflowToolNestedToolsStepModelInput {
    type: 'nested_tools';
  }
  export interface MaxIterationsExceeded extends _WorkflowToolMaxIterationsExceededStepModel {
    type: 'max_iterations_exceeded';
  }
}

export const workflowToolResponseModelInputStepsItem: core.serialization.Schema<
  any,
  WorkflowToolResponseModelInputStepsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  edge: core.serialization.lazyObject(
    () => workflowToolEdgeStepModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  nested_tools: core.serialization.lazyObject(
    () =>
      workflowToolNestedToolsStepModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  max_iterations_exceeded: core.serialization.lazyObject(
    () =>
      workflowToolMaxIterationsExceededStepModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const workflowToolResponseModelInputStepsItemResponse =
  workflowToolResponseModelInputStepsItem;
export const workflowToolResponseModelInputStepsItemRequest =
  workflowToolResponseModelInputStepsItem;
