import * as core from '../../core';
import {
  WorkflowUnconditionalModelOutput as _WorkflowUnconditionalModelOutput,
  workflowUnconditionalModelOutput,
} from './WorkflowUnconditionalModelOutput';
import {
  WorkflowLlmConditionModelOutput as _WorkflowLlmConditionModelOutput,
  workflowLlmConditionModelOutput,
} from './WorkflowLlmConditionModelOutput';
import {
  WorkflowResultConditionModelOutput as _WorkflowResultConditionModelOutput,
  workflowResultConditionModelOutput,
} from './WorkflowResultConditionModelOutput';
import {
  WorkflowExpressionConditionModelOutput as _WorkflowExpressionConditionModelOutput,
  workflowExpressionConditionModelOutput,
} from './WorkflowExpressionConditionModelOutput';

export type WorkflowEdgeModelOutputBackwardCondition =
  | WorkflowEdgeModelOutputBackwardCondition.Unconditional
  | WorkflowEdgeModelOutputBackwardCondition.Llm
  | WorkflowEdgeModelOutputBackwardCondition.Result
  | WorkflowEdgeModelOutputBackwardCondition.Expression;

export namespace WorkflowEdgeModelOutputBackwardCondition {
  export interface Unconditional extends _WorkflowUnconditionalModelOutput {
    type: 'unconditional';
  }
  export interface Llm extends _WorkflowLlmConditionModelOutput {
    type: 'llm';
  }
  export interface Result extends _WorkflowResultConditionModelOutput {
    type: 'result';
  }
  export interface Expression extends _WorkflowExpressionConditionModelOutput {
    type: 'expression';
  }
}

export const workflowEdgeModelOutputBackwardCondition: core.serialization.Schema<
  any,
  WorkflowEdgeModelOutputBackwardCondition
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  unconditional: core.serialization.lazyObject(
    () => workflowUnconditionalModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  llm: core.serialization.lazyObject(
    () => workflowLlmConditionModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  result: core.serialization.lazyObject(
    () =>
      workflowResultConditionModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  expression: core.serialization.lazyObject(
    () =>
      workflowExpressionConditionModelOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const workflowEdgeModelOutputBackwardConditionResponse =
  workflowEdgeModelOutputBackwardCondition;
export const workflowEdgeModelOutputBackwardConditionRequest =
  workflowEdgeModelOutputBackwardCondition;
