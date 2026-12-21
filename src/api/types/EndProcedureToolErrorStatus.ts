import * as core from '../../core';

export const EndProcedureToolErrorStatus = {
  NotFound: 'not_found',
  InvalidId: 'invalid_id',
  NotActive: 'not_active',
} as const;

export type EndProcedureToolErrorStatus =
  (typeof EndProcedureToolErrorStatus)[keyof typeof EndProcedureToolErrorStatus];

export const endProcedureToolErrorStatus: core.serialization.Schema<
  any,
  EndProcedureToolErrorStatus
> = core.serialization.enum_(['not_found', 'invalid_id', 'not_active']);
