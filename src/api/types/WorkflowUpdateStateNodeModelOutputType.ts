import * as core from '../../core';

export const WorkflowUpdateStateNodeModelOutputType = {
  UpdateState: 'update_state',
} as const;

export type WorkflowUpdateStateNodeModelOutputType =
  (typeof WorkflowUpdateStateNodeModelOutputType)[keyof typeof WorkflowUpdateStateNodeModelOutputType];

export const workflowUpdateStateNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowUpdateStateNodeModelOutputType
> = core.serialization.stringLiteral('update_state');
