import * as core from '../../core';

export const WorkflowStateUpdateInputType = {
  DynamicVariable: 'dynamic_variable',
} as const;

export type WorkflowStateUpdateInputType =
  (typeof WorkflowStateUpdateInputType)[keyof typeof WorkflowStateUpdateInputType];

export const workflowStateUpdateInputType: core.serialization.Schema<
  any,
  WorkflowStateUpdateInputType
> = core.serialization.stringLiteral('dynamic_variable');
