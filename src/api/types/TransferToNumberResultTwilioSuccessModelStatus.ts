import * as core from '../../core';

export const TransferToNumberResultTwilioSuccessModelStatus = {
  Success: 'success',
} as const;

export type TransferToNumberResultTwilioSuccessModelStatus =
  (typeof TransferToNumberResultTwilioSuccessModelStatus)[keyof typeof TransferToNumberResultTwilioSuccessModelStatus];

export const transferToNumberResultTwilioSuccessModelStatus: core.serialization.Schema<
  any,
  TransferToNumberResultTwilioSuccessModelStatus
> = core.serialization.stringLiteral('success');
