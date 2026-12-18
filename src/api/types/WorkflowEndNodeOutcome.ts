import * as core from '../../core';

export const WorkflowEndNodeOutcome = {
  Success: 'success',
  Failure: 'failure',
} as const;

export type WorkflowEndNodeOutcome =
  (typeof WorkflowEndNodeOutcome)[keyof typeof WorkflowEndNodeOutcome];

export const workflowEndNodeOutcome: core.serialization.Schema<any, WorkflowEndNodeOutcome> =
  core.serialization.enum_(['success', 'failure']);
