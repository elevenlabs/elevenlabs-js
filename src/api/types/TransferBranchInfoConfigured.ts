import * as core from '../../core';
import {
  TransferBranchInfoConfiguredBranchReason,
  transferBranchInfoConfiguredBranchReason,
} from './TransferBranchInfoConfiguredBranchReason';

export interface TransferBranchInfoConfigured {
  branchReason: 'configured';
  branchId: string;
}
/**
 * zurg schema for the TransferBranchInfoConfigured model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferBranchInfoConfigured: core.serialization.Schema<
  any,
  TransferBranchInfoConfigured
> = core.serialization.object({
  branchId: core.serialization.property('branch_id', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, TransferBranchInfoConfigured>;
export const transferBranchInfoConfiguredResponse = transferBranchInfoConfigured;
export const transferBranchInfoConfiguredRequest = transferBranchInfoConfigured;
