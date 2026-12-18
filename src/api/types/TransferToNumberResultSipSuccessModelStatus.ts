import * as core from '../../core';

export const TransferToNumberResultSipSuccessModelStatus = {
  Success: 'success',
} as const;

export type TransferToNumberResultSipSuccessModelStatus =
  (typeof TransferToNumberResultSipSuccessModelStatus)[keyof typeof TransferToNumberResultSipSuccessModelStatus];

export const transferToNumberResultSipSuccessModelStatus: core.serialization.Schema<
  any,
  TransferToNumberResultSipSuccessModelStatus
> = core.serialization.stringLiteral('success');
