import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelInputForwardConditionRequest,
  workflowEdgeModelInputForwardConditionResponse,
} from '../../api/types/WorkflowEdgeModelInputForwardCondition';
import type { WorkflowExpressionConditionModelInput as _WorkflowExpressionConditionModelInput } from './WorkflowExpressionConditionModelInput';
import type { WorkflowLlmConditionModelInput as _WorkflowLlmConditionModelInput } from './WorkflowLlmConditionModelInput';
import type { WorkflowResultConditionModelInput as _WorkflowResultConditionModelInput } from './WorkflowResultConditionModelInput';
import type { WorkflowUnconditionalModelInput as _WorkflowUnconditionalModelInput } from './WorkflowUnconditionalModelInput';

export const WorkflowEdgeModelInputForwardCondition: core.serialization.Schema<
  WorkflowEdgeModelInputForwardCondition.Raw,
  ElevenLabs.WorkflowEdgeModelInputForwardCondition
> = workflowEdgeModelInputForwardConditionResponse;

export declare namespace WorkflowEdgeModelInputForwardCondition {
  export type Raw =
    | WorkflowEdgeModelInputForwardCondition.Unconditional
    | WorkflowEdgeModelInputForwardCondition.Llm
    | WorkflowEdgeModelInputForwardCondition.Result
    | WorkflowEdgeModelInputForwardCondition.Expression;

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
