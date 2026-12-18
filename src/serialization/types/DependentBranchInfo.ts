import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentBranchInfoRequest,
  dependentBranchInfoResponse,
} from '../../api/types/DependentBranchInfo';

export const DependentBranchInfo: core.serialization.Schema<
  DependentBranchInfo.Raw,
  ElevenLabs.DependentBranchInfo
> = dependentBranchInfoResponse;

export declare namespace DependentBranchInfo {
  export interface Raw {
    agent_id: string;
    agent_name: string;
    branch_id: string;
    branch_name: string;
    is_main: boolean;
  }
}
