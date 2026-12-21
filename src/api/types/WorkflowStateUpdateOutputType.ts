import * as core from '../../core';

export const WorkflowStateUpdateOutputType = {
  DynamicVariable: 'dynamic_variable',
} as const;

export type WorkflowStateUpdateOutputType =
  (typeof WorkflowStateUpdateOutputType)[keyof typeof WorkflowStateUpdateOutputType];

export const workflowStateUpdateOutputType: core.serialization.Schema<
  any,
  WorkflowStateUpdateOutputType
> = core.serialization.stringLiteral('dynamic_variable');
