import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentBranchBasicInfoRequest,
  agentBranchBasicInfoResponse,
} from '../../api/types/AgentBranchBasicInfo';

export const AgentBranchBasicInfo: core.serialization.Schema<
  AgentBranchBasicInfo.Raw,
  ElevenLabs.AgentBranchBasicInfo
> = agentBranchBasicInfoResponse;

export declare namespace AgentBranchBasicInfo {
  export interface Raw {
    id: string;
    name: string;
  }
}
