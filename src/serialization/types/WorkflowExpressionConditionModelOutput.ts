import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowExpressionConditionModelOutputRequest,
  workflowExpressionConditionModelOutputResponse,
} from '../../api/types/WorkflowExpressionConditionModelOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { WorkflowExpressionConditionModelOutputType } from './WorkflowExpressionConditionModelOutputType';

export const WorkflowExpressionConditionModelOutput: core.serialization.Schema<
  WorkflowExpressionConditionModelOutput.Raw,
  ElevenLabs.WorkflowExpressionConditionModelOutput
> = workflowExpressionConditionModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowExpressionConditionModelOutput.Raw,
  ElevenLabs.WorkflowExpressionConditionModelOutput
>;

export declare namespace WorkflowExpressionConditionModelOutput {
  export interface Raw {
    label: string | null;
    type: WorkflowExpressionConditionModelOutputType.Raw;
    expression: AstNodeOutput.Raw;
  }
}
