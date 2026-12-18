import * as core from '../../core';

export const WorkflowSayNodeModelOutputType = {
  Say: 'say',
} as const;

export type WorkflowSayNodeModelOutputType =
  (typeof WorkflowSayNodeModelOutputType)[keyof typeof WorkflowSayNodeModelOutputType];

export const workflowSayNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowSayNodeModelOutputType
> = core.serialization.stringLiteral('say');
