import * as core from '../../core';

export const TransferBranchInfoDefaultingToMainBranchReason = {
  DefaultingToMain: 'defaulting_to_main',
} as const;

export type TransferBranchInfoDefaultingToMainBranchReason =
  (typeof TransferBranchInfoDefaultingToMainBranchReason)[keyof typeof TransferBranchInfoDefaultingToMainBranchReason];

export const transferBranchInfoDefaultingToMainBranchReason: core.serialization.Schema<
  any,
  TransferBranchInfoDefaultingToMainBranchReason
> = core.serialization.stringLiteral('defaulting_to_main');
