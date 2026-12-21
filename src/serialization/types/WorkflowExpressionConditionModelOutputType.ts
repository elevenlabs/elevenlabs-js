import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowExpressionConditionModelOutputType } from '../../api/types/WorkflowExpressionConditionModelOutputType';

export const WorkflowExpressionConditionModelOutputType: core.serialization.Schema<
  WorkflowExpressionConditionModelOutputType.Raw,
  ElevenLabs.WorkflowExpressionConditionModelOutputType
> = workflowExpressionConditionModelOutputType;

export declare namespace WorkflowExpressionConditionModelOutputType {
  export type Raw = 'expression';
}
