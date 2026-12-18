import * as core from '../../core';

export const WorkflowResultConditionModelOutputType = {
  Result: 'result',
} as const;

export type WorkflowResultConditionModelOutputType =
  (typeof WorkflowResultConditionModelOutputType)[keyof typeof WorkflowResultConditionModelOutputType];

export const workflowResultConditionModelOutputType: core.serialization.Schema<
  any,
  WorkflowResultConditionModelOutputType
> = core.serialization.stringLiteral('result');
