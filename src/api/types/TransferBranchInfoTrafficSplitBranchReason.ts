import * as core from '../../core';

export const TransferBranchInfoTrafficSplitBranchReason = {
  TrafficSplit: 'traffic_split',
} as const;

export type TransferBranchInfoTrafficSplitBranchReason =
  (typeof TransferBranchInfoTrafficSplitBranchReason)[keyof typeof TransferBranchInfoTrafficSplitBranchReason];

export const transferBranchInfoTrafficSplitBranchReason: core.serialization.Schema<
  any,
  TransferBranchInfoTrafficSplitBranchReason
> = core.serialization.stringLiteral('traffic_split');
