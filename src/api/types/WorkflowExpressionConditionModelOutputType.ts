import * as core from '../../core';

export const WorkflowExpressionConditionModelOutputType = {
  Expression: 'expression',
} as const;

export type WorkflowExpressionConditionModelOutputType =
  (typeof WorkflowExpressionConditionModelOutputType)[keyof typeof WorkflowExpressionConditionModelOutputType];

export const workflowExpressionConditionModelOutputType: core.serialization.Schema<
  any,
  WorkflowExpressionConditionModelOutputType
> = core.serialization.stringLiteral('expression');
