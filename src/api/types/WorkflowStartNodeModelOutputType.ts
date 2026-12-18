import * as core from '../../core';

export const WorkflowStartNodeModelOutputType = {
  Start: 'start',
} as const;

export type WorkflowStartNodeModelOutputType =
  (typeof WorkflowStartNodeModelOutputType)[keyof typeof WorkflowStartNodeModelOutputType];

export const workflowStartNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowStartNodeModelOutputType
> = core.serialization.stringLiteral('start');
