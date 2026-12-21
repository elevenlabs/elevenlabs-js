import * as core from '../../core';
import {
  TransferBranchInfoTrafficSplitBranchReason,
  transferBranchInfoTrafficSplitBranchReason,
} from './TransferBranchInfoTrafficSplitBranchReason';

export interface TransferBranchInfoTrafficSplit {
  branchReason: 'traffic_split';
  branchId: string;
  trafficPercentage: number;
}
/**
 * zurg schema for the TransferBranchInfoTrafficSplit model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferBranchInfoTrafficSplit: core.serialization.Schema<
  any,
  TransferBranchInfoTrafficSplit
> = core.serialization.object({
  branchId: core.serialization.property('branch_id', core.serialization.string()),
  trafficPercentage: core.serialization.property('traffic_percentage', core.serialization.number()),
}) as unknown as core.serialization.Schema<any, TransferBranchInfoTrafficSplit>;
export const transferBranchInfoTrafficSplitResponse = transferBranchInfoTrafficSplit;
export const transferBranchInfoTrafficSplitRequest = transferBranchInfoTrafficSplit;
