import * as core from '../../core';

export const ExperimentAssignmentSource = {
  ServerBranch: 'server_branch',
  ClientDeclared: 'client_declared',
} as const;

export type ExperimentAssignmentSource =
  (typeof ExperimentAssignmentSource)[keyof typeof ExperimentAssignmentSource];

export const experimentAssignmentSource: core.serialization.Schema<
  any,
  ExperimentAssignmentSource
> = core.serialization.enum_(['server_branch', 'client_declared']);
