import * as core from '../../core';

export const StartProcedureToolErrorStatus = {
  NotFound: 'not_found',
  InvalidName: 'invalid_name',
  AlreadyActive: 'already_active',
} as const;

export type StartProcedureToolErrorStatus =
  (typeof StartProcedureToolErrorStatus)[keyof typeof StartProcedureToolErrorStatus];

export const startProcedureToolErrorStatus: core.serialization.Schema<
  any,
  StartProcedureToolErrorStatus
> = core.serialization.enum_(['not_found', 'invalid_name', 'already_active']);
