import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolResultSuccessModelInputBranchInfoRequest,
  transferToAgentToolResultSuccessModelInputBranchInfoResponse,
} from '../../api/types/TransferToAgentToolResultSuccessModelInputBranchInfo';
import type { TransferBranchInfoConfigured as _TransferBranchInfoConfigured } from './TransferBranchInfoConfigured';
import type { TransferBranchInfoDefaultingToMain as _TransferBranchInfoDefaultingToMain } from './TransferBranchInfoDefaultingToMain';
import type { TransferBranchInfoTrafficSplit as _TransferBranchInfoTrafficSplit } from './TransferBranchInfoTrafficSplit';

export const TransferToAgentToolResultSuccessModelInputBranchInfo: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelInputBranchInfo.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelInputBranchInfo
> = transferToAgentToolResultSuccessModelInputBranchInfoResponse;

export declare namespace TransferToAgentToolResultSuccessModelInputBranchInfo {
  export type Raw =
    | TransferToAgentToolResultSuccessModelInputBranchInfo.Configured
    | TransferToAgentToolResultSuccessModelInputBranchInfo.TrafficSplit
    | TransferToAgentToolResultSuccessModelInputBranchInfo.DefaultingToMain;

  export interface Configured extends _TransferBranchInfoConfigured.Raw {
    branch_reason: 'configured';
  }
  export interface TrafficSplit extends _TransferBranchInfoTrafficSplit.Raw {
    branch_reason: 'traffic_split';
  }
  export interface DefaultingToMain extends _TransferBranchInfoDefaultingToMain.Raw {
    branch_reason: 'defaulting_to_main';
  }
}
