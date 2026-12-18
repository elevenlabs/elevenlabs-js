import * as core from '../../core';

export const WorkflowToolNodeModelOutputType = {
  Tool: 'tool',
} as const;

export type WorkflowToolNodeModelOutputType =
  (typeof WorkflowToolNodeModelOutputType)[keyof typeof WorkflowToolNodeModelOutputType];

export const workflowToolNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowToolNodeModelOutputType
> = core.serialization.stringLiteral('tool');
