import * as core from '../../core';

export const TransferToAgentToolResultSuccessModelInputStatus = {
  Success: 'success',
} as const;

export type TransferToAgentToolResultSuccessModelInputStatus =
  (typeof TransferToAgentToolResultSuccessModelInputStatus)[keyof typeof TransferToAgentToolResultSuccessModelInputStatus];

export const transferToAgentToolResultSuccessModelInputStatus: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelInputStatus
> = core.serialization.stringLiteral('success');
