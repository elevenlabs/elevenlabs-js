import * as core from '../../core';

export const TransferToNumberResultExotelSuccessModelStatus = {
  Success: 'success',
} as const;

export type TransferToNumberResultExotelSuccessModelStatus =
  (typeof TransferToNumberResultExotelSuccessModelStatus)[keyof typeof TransferToNumberResultExotelSuccessModelStatus];

export const transferToNumberResultExotelSuccessModelStatus: core.serialization.Schema<
  any,
  TransferToNumberResultExotelSuccessModelStatus
> = core.serialization.stringLiteral('success');
