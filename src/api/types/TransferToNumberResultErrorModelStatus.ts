import * as core from '../../core';

export const TransferToNumberResultErrorModelStatus = {
  Error: 'error',
} as const;

export type TransferToNumberResultErrorModelStatus =
  (typeof TransferToNumberResultErrorModelStatus)[keyof typeof TransferToNumberResultErrorModelStatus];

export const transferToNumberResultErrorModelStatus: core.serialization.Schema<
  any,
  TransferToNumberResultErrorModelStatus
> = core.serialization.stringLiteral('error');
