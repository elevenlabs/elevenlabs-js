import * as core from '../../core';
import {
  WorkflowUnconditionalModelInput as _WorkflowUnconditionalModelInput,
  workflowUnconditionalModelInput,
} from './WorkflowUnconditionalModelInput';
import {
  WorkflowLlmConditionModelInput as _WorkflowLlmConditionModelInput,
  workflowLlmConditionModelInput,
} from './WorkflowLlmConditionModelInput';
import {
  WorkflowResultConditionModelInput as _WorkflowResultConditionModelInput,
  workflowResultConditionModelInput,
} from './WorkflowResultConditionModelInput';
import {
  WorkflowExpressionConditionModelInput as _WorkflowExpressionConditionModelInput,
  workflowExpressionConditionModelInput,
} from './WorkflowExpressionConditionModelInput';

export type WorkflowEdgeModelInputForwardCondition =
  | WorkflowEdgeModelInputForwardCondition.Unconditional
  | WorkflowEdgeModelInputForwardCondition.Llm
  | WorkflowEdgeModelInputForwardCondition.Result
  | WorkflowEdgeModelInputForwardCondition.Expression;

export namespace WorkflowEdgeModelInputForwardCondition {
  export interface Unconditional extends _WorkflowUnconditionalModelInput {
    type: 'unconditional';
  }
  export interface Llm extends _WorkflowLlmConditionModelInput {
    type: 'llm';
  }
  export interface Result extends _WorkflowResultConditionModelInput {
    type: 'result';
  }
  export interface Expression extends _WorkflowExpressionConditionModelInput {
    type: 'expression';
  }
}

export const workflowEdgeModelInputForwardCondition: core.serialization.Schema<
  any,
  WorkflowEdgeModelInputForwardCondition
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  unconditional: core.serialization.lazyObject(
    () => workflowUnconditionalModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  llm: core.serialization.lazyObject(
    () => workflowLlmConditionModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  result: core.serialization.lazyObject(
    () => workflowResultConditionModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  expression: core.serialization.lazyObject(
    () =>
      workflowExpressionConditionModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const workflowEdgeModelInputForwardConditionResponse =
  workflowEdgeModelInputForwardCondition;
export const workflowEdgeModelInputForwardConditionRequest = workflowEdgeModelInputForwardCondition;
