import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolResultSuccessModelOutputBranchInfoRequest,
  transferToAgentToolResultSuccessModelOutputBranchInfoResponse,
} from '../../api/types/TransferToAgentToolResultSuccessModelOutputBranchInfo';
import type { TransferBranchInfoConfigured as _TransferBranchInfoConfigured } from './TransferBranchInfoConfigured';
import type { TransferBranchInfoDefaultingToMain as _TransferBranchInfoDefaultingToMain } from './TransferBranchInfoDefaultingToMain';
import type { TransferBranchInfoTrafficSplit as _TransferBranchInfoTrafficSplit } from './TransferBranchInfoTrafficSplit';

export const TransferToAgentToolResultSuccessModelOutputBranchInfo: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelOutputBranchInfo.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelOutputBranchInfo
> = transferToAgentToolResultSuccessModelOutputBranchInfoResponse;

export declare namespace TransferToAgentToolResultSuccessModelOutputBranchInfo {
  export type Raw =
    | TransferToAgentToolResultSuccessModelOutputBranchInfo.Configured
    | TransferToAgentToolResultSuccessModelOutputBranchInfo.TrafficSplit
    | TransferToAgentToolResultSuccessModelOutputBranchInfo.DefaultingToMain;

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
