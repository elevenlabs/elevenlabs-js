import * as core from '../../core';

export const WorkflowEndNodeModelOutputType = {
  End: 'end',
} as const;

export type WorkflowEndNodeModelOutputType =
  (typeof WorkflowEndNodeModelOutputType)[keyof typeof WorkflowEndNodeModelOutputType];

export const workflowEndNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowEndNodeModelOutputType
> = core.serialization.stringLiteral('end');
