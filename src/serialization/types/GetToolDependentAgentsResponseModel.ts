import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getToolDependentAgentsResponseModelRequest,
  getToolDependentAgentsResponseModelResponse,
} from '../../api/types/GetToolDependentAgentsResponseModel';
import type { DependentBranchInfo } from './DependentBranchInfo';
import type { GetToolDependentAgentsResponseModelAgentsItem } from './GetToolDependentAgentsResponseModelAgentsItem';

export const GetToolDependentAgentsResponseModel: core.serialization.Schema<
  GetToolDependentAgentsResponseModel.Raw,
  ElevenLabs.GetToolDependentAgentsResponseModel
> = getToolDependentAgentsResponseModelResponse;

export declare namespace GetToolDependentAgentsResponseModel {
  export interface Raw {
    agents: GetToolDependentAgentsResponseModelAgentsItem.Raw[];
    branches?: DependentBranchInfo.Raw[] | null;
    next_cursor?: string | null;
    has_more: boolean;
  }
}
