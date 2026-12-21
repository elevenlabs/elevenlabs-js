import * as core from '../../core';
import {
  TransferBranchInfoDefaultingToMainBranchReason,
  transferBranchInfoDefaultingToMainBranchReason,
} from './TransferBranchInfoDefaultingToMainBranchReason';

export interface TransferBranchInfoDefaultingToMain {
  branchReason: 'defaulting_to_main';
  branchId: string;
}
/**
 * zurg schema for the TransferBranchInfoDefaultingToMain model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferBranchInfoDefaultingToMain: core.serialization.Schema<
  any,
  TransferBranchInfoDefaultingToMain
> = core.serialization.object({
  branchId: core.serialization.property('branch_id', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, TransferBranchInfoDefaultingToMain>;
export const transferBranchInfoDefaultingToMainResponse = transferBranchInfoDefaultingToMain;
export const transferBranchInfoDefaultingToMainRequest = transferBranchInfoDefaultingToMain;
