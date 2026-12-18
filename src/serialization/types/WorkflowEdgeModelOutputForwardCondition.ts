import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEdgeModelOutputForwardConditionRequest,
  workflowEdgeModelOutputForwardConditionResponse,
} from '../../api/types/WorkflowEdgeModelOutputForwardCondition';
import type { WorkflowExpressionConditionModelOutput as _WorkflowExpressionConditionModelOutput } from './WorkflowExpressionConditionModelOutput';
import type { WorkflowLlmConditionModelOutput as _WorkflowLlmConditionModelOutput } from './WorkflowLlmConditionModelOutput';
import type { WorkflowResultConditionModelOutput as _WorkflowResultConditionModelOutput } from './WorkflowResultConditionModelOutput';
import type { WorkflowUnconditionalModelOutput as _WorkflowUnconditionalModelOutput } from './WorkflowUnconditionalModelOutput';

export const WorkflowEdgeModelOutputForwardCondition: core.serialization.Schema<
  WorkflowEdgeModelOutputForwardCondition.Raw,
  ElevenLabs.WorkflowEdgeModelOutputForwardCondition
> = workflowEdgeModelOutputForwardConditionResponse;

export declare namespace WorkflowEdgeModelOutputForwardCondition {
  export type Raw =
    | WorkflowEdgeModelOutputForwardCondition.Unconditional
    | WorkflowEdgeModelOutputForwardCondition.Llm
    | WorkflowEdgeModelOutputForwardCondition.Result
    | WorkflowEdgeModelOutputForwardCondition.Expression;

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
