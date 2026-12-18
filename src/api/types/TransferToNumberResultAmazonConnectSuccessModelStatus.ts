import * as core from '../../core';

export const TransferToNumberResultAmazonConnectSuccessModelStatus = {
  Success: 'success',
} as const;

export type TransferToNumberResultAmazonConnectSuccessModelStatus =
  (typeof TransferToNumberResultAmazonConnectSuccessModelStatus)[keyof typeof TransferToNumberResultAmazonConnectSuccessModelStatus];

export const transferToNumberResultAmazonConnectSuccessModelStatus: core.serialization.Schema<
  any,
  TransferToNumberResultAmazonConnectSuccessModelStatus
> = core.serialization.stringLiteral('success');
