import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelInputBackwardConditionRequest,
  workflowEdgeModelInputBackwardConditionResponse,
} from '../../api/types/WorkflowEdgeModelInputBackwardCondition';
import type { WorkflowExpressionConditionModelInput as _WorkflowExpressionConditionModelInput } from './WorkflowExpressionConditionModelInput';
import type { WorkflowLlmConditionModelInput as _WorkflowLlmConditionModelInput } from './WorkflowLlmConditionModelInput';
import type { WorkflowResultConditionModelInput as _WorkflowResultConditionModelInput } from './WorkflowResultConditionModelInput';
import type { WorkflowUnconditionalModelInput as _WorkflowUnconditionalModelInput } from './WorkflowUnconditionalModelInput';

export const WorkflowEdgeModelInputBackwardCondition: core.serialization.Schema<
  WorkflowEdgeModelInputBackwardCondition.Raw,
  ElevenLabs.WorkflowEdgeModelInputBackwardCondition
> = workflowEdgeModelInputBackwardConditionResponse;

export declare namespace WorkflowEdgeModelInputBackwardCondition {
  export type Raw =
    | WorkflowEdgeModelInputBackwardCondition.Unconditional
    | WorkflowEdgeModelInputBackwardCondition.Llm
    | WorkflowEdgeModelInputBackwardCondition.Result
    | WorkflowEdgeModelInputBackwardCondition.Expression;

  export interface Unconditional extends _WorkflowUnconditionalModelInput.Raw {
    type: 'unconditional';
  }
  export interface Llm extends _WorkflowLlmConditionModelInput.Raw {
    type: 'llm';
  }
  export interface Result extends _WorkflowResultConditionModelInput.Raw {
    type: 'result';
  }
  export interface Expression extends _WorkflowExpressionConditionModelInput.Raw {
    type: 'expression';
  }
}
