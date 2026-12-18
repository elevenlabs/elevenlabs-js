import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowExpressionConditionModelInputRequest,
  workflowExpressionConditionModelInputResponse,
} from '../../api/types/WorkflowExpressionConditionModelInput';
import type { AstNodeInput } from './AstNodeInput';

export const WorkflowExpressionConditionModelInput: core.serialization.Schema<
  WorkflowExpressionConditionModelInput.Raw,
  ElevenLabs.WorkflowExpressionConditionModelInput
> = workflowExpressionConditionModelInputResponse;

export declare namespace WorkflowExpressionConditionModelInput {
  export interface Raw {
    label?: string | null;
    expression: AstNodeInput.Raw;
  }
}
