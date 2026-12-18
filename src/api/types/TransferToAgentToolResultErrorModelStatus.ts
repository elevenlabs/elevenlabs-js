import * as core from '../../core';

export const TransferToAgentToolResultErrorModelStatus = {
  Error: 'error',
} as const;

export type TransferToAgentToolResultErrorModelStatus =
  (typeof TransferToAgentToolResultErrorModelStatus)[keyof typeof TransferToAgentToolResultErrorModelStatus];

export const transferToAgentToolResultErrorModelStatus: core.serialization.Schema<
  any,
  TransferToAgentToolResultErrorModelStatus
> = core.serialization.stringLiteral('error');
