import * as core from '../../core';

export const StartProcedureToolResultSuccessModelStatus = {
  Success: 'success',
} as const;

export type StartProcedureToolResultSuccessModelStatus =
  (typeof StartProcedureToolResultSuccessModelStatus)[keyof typeof StartProcedureToolResultSuccessModelStatus];

export const startProcedureToolResultSuccessModelStatus: core.serialization.Schema<
  any,
  StartProcedureToolResultSuccessModelStatus
> = core.serialization.stringLiteral('success');
