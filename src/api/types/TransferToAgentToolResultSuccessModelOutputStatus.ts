import * as core from '../../core';

export const TransferToAgentToolResultSuccessModelOutputStatus = {
  Success: 'success',
} as const;

export type TransferToAgentToolResultSuccessModelOutputStatus =
  (typeof TransferToAgentToolResultSuccessModelOutputStatus)[keyof typeof TransferToAgentToolResultSuccessModelOutputStatus];

export const transferToAgentToolResultSuccessModelOutputStatus: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelOutputStatus
> = core.serialization.stringLiteral('success');
