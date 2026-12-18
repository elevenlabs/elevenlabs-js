import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentSubagentDependentsResponseModelRequest,
  getAgentSubagentDependentsResponseModelResponse,
} from '../../api/types/GetAgentSubagentDependentsResponseModel';
import type { DependentBranchInfo } from './DependentBranchInfo';
import type { GetAgentSubagentDependentsResponseModelAgentsItem } from './GetAgentSubagentDependentsResponseModelAgentsItem';

export const GetAgentSubagentDependentsResponseModel: core.serialization.Schema<
  GetAgentSubagentDependentsResponseModel.Raw,
  ElevenLabs.GetAgentSubagentDependentsResponseModel
> = getAgentSubagentDependentsResponseModelResponse;

export declare namespace GetAgentSubagentDependentsResponseModel {
  export interface Raw {
    agents: GetAgentSubagentDependentsResponseModelAgentsItem.Raw[];
    branches?: DependentBranchInfo.Raw[] | null;
    next_cursor?: string | null;
    has_more: boolean;
  }
}
