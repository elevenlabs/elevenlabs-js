import * as core from '../../core';
import {
  TransferBranchInfoConfigured as _TransferBranchInfoConfigured,
  transferBranchInfoConfigured,
} from './TransferBranchInfoConfigured';
import {
  TransferBranchInfoTrafficSplit as _TransferBranchInfoTrafficSplit,
  transferBranchInfoTrafficSplit,
} from './TransferBranchInfoTrafficSplit';
import {
  TransferBranchInfoDefaultingToMain as _TransferBranchInfoDefaultingToMain,
  transferBranchInfoDefaultingToMain,
} from './TransferBranchInfoDefaultingToMain';

export type TransferToAgentToolResultSuccessModelOutputBranchInfo =
  | TransferToAgentToolResultSuccessModelOutputBranchInfo.Configured
  | TransferToAgentToolResultSuccessModelOutputBranchInfo.TrafficSplit
  | TransferToAgentToolResultSuccessModelOutputBranchInfo.DefaultingToMain;

export namespace TransferToAgentToolResultSuccessModelOutputBranchInfo {
  export interface Configured extends _TransferBranchInfoConfigured {
    branchReason: 'configured';
  }
  export interface TrafficSplit extends _TransferBranchInfoTrafficSplit {
    branchReason: 'traffic_split';
  }
  export interface DefaultingToMain extends _TransferBranchInfoDefaultingToMain {
    branchReason: 'defaulting_to_main';
  }
}

export const transferToAgentToolResultSuccessModelOutputBranchInfo: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelOutputBranchInfo
> = core.serialization.union(core.serialization.discriminant('branchReason', 'branch_reason'), {
  configured: core.serialization.lazyObject(
    () => transferBranchInfoConfigured as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  traffic_split: core.serialization.lazyObject(
    () => transferBranchInfoTrafficSplit as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  defaulting_to_main: core.serialization.lazyObject(
    () =>
      transferBranchInfoDefaultingToMain as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const transferToAgentToolResultSuccessModelOutputBranchInfoResponse =
  transferToAgentToolResultSuccessModelOutputBranchInfo;
export const transferToAgentToolResultSuccessModelOutputBranchInfoRequest =
  transferToAgentToolResultSuccessModelOutputBranchInfo;
