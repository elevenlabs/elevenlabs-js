import * as core from '../../core';

export const EndProcedureToolResultSuccessModelStatus = {
  Success: 'success',
} as const;

export type EndProcedureToolResultSuccessModelStatus =
  (typeof EndProcedureToolResultSuccessModelStatus)[keyof typeof EndProcedureToolResultSuccessModelStatus];

export const endProcedureToolResultSuccessModelStatus: core.serialization.Schema<
  any,
  EndProcedureToolResultSuccessModelStatus
> = core.serialization.stringLiteral('success');
