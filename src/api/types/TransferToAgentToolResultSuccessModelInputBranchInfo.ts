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

export type TransferToAgentToolResultSuccessModelInputBranchInfo =
  | TransferToAgentToolResultSuccessModelInputBranchInfo.Configured
  | TransferToAgentToolResultSuccessModelInputBranchInfo.TrafficSplit
  | TransferToAgentToolResultSuccessModelInputBranchInfo.DefaultingToMain;

export namespace TransferToAgentToolResultSuccessModelInputBranchInfo {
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

export const transferToAgentToolResultSuccessModelInputBranchInfo: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelInputBranchInfo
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
export const transferToAgentToolResultSuccessModelInputBranchInfoResponse =
  transferToAgentToolResultSuccessModelInputBranchInfo;
export const transferToAgentToolResultSuccessModelInputBranchInfoRequest =
  transferToAgentToolResultSuccessModelInputBranchInfo;
