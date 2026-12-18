import * as core from '../../core';

export const WorkflowUnconditionalModelOutputType = {
  Unconditional: 'unconditional',
} as const;

export type WorkflowUnconditionalModelOutputType =
  (typeof WorkflowUnconditionalModelOutputType)[keyof typeof WorkflowUnconditionalModelOutputType];

export const workflowUnconditionalModelOutputType: core.serialization.Schema<
  any,
  WorkflowUnconditionalModelOutputType
> = core.serialization.stringLiteral('unconditional');
