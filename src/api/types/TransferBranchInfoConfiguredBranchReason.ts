import * as core from '../../core';

export const TransferBranchInfoConfiguredBranchReason = {
  Configured: 'configured',
} as const;

export type TransferBranchInfoConfiguredBranchReason =
  (typeof TransferBranchInfoConfiguredBranchReason)[keyof typeof TransferBranchInfoConfiguredBranchReason];

export const transferBranchInfoConfiguredBranchReason: core.serialization.Schema<
  any,
  TransferBranchInfoConfiguredBranchReason
> = core.serialization.stringLiteral('configured');
