import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelOutputBackwardConditionRequest,
  workflowEdgeModelOutputBackwardConditionResponse,
} from '../../api/types/WorkflowEdgeModelOutputBackwardCondition';
import type { WorkflowExpressionConditionModelOutput as _WorkflowExpressionConditionModelOutput } from './WorkflowExpressionConditionModelOutput';
import type { WorkflowLlmConditionModelOutput as _WorkflowLlmConditionModelOutput } from './WorkflowLlmConditionModelOutput';
import type { WorkflowResultConditionModelOutput as _WorkflowResultConditionModelOutput } from './WorkflowResultConditionModelOutput';
import type { WorkflowUnconditionalModelOutput as _WorkflowUnconditionalModelOutput } from './WorkflowUnconditionalModelOutput';

export const WorkflowEdgeModelOutputBackwardCondition: core.serialization.Schema<
  WorkflowEdgeModelOutputBackwardCondition.Raw,
  ElevenLabs.WorkflowEdgeModelOutputBackwardCondition
> = workflowEdgeModelOutputBackwardConditionResponse;

export declare namespace WorkflowEdgeModelOutputBackwardCondition {
  export type Raw =
    | WorkflowEdgeModelOutputBackwardCondition.Unconditional
    | WorkflowEdgeModelOutputBackwardCondition.Llm
    | WorkflowEdgeModelOutputBackwardCondition.Result
    | WorkflowEdgeModelOutputBackwardCondition.Expression;

  export interface Unconditional extends _WorkflowUnconditionalModelOutput.Raw {
    type: 'unconditional';
  }
  export interface Llm extends _WorkflowLlmConditionModelOutput.Raw {
    type: 'llm';
  }
  export interface Result extends _WorkflowResultConditionModelOutput.Raw {
    type: 'result';
  }
  export interface Expression extends _WorkflowExpressionConditionModelOutput.Raw {
    type: 'expression';
  }
}
