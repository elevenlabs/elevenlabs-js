import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAnalysisItemDependentAgentsResponseModelRequest,
  getAnalysisItemDependentAgentsResponseModelResponse,
} from '../../api/types/GetAnalysisItemDependentAgentsResponseModel';
import type { DependentBranchInfo } from './DependentBranchInfo';
import type { GetAnalysisItemDependentAgentsResponseModelAgentsItem } from './GetAnalysisItemDependentAgentsResponseModelAgentsItem';

export const GetAnalysisItemDependentAgentsResponseModel: core.serialization.Schema<
  GetAnalysisItemDependentAgentsResponseModel.Raw,
  ElevenLabs.GetAnalysisItemDependentAgentsResponseModel
> = getAnalysisItemDependentAgentsResponseModelResponse;

export declare namespace GetAnalysisItemDependentAgentsResponseModel {
  export interface Raw {
    agents: GetAnalysisItemDependentAgentsResponseModelAgentsItem.Raw[];
    branches?: DependentBranchInfo.Raw[] | null;
    next_cursor?: string | null;
    has_more: boolean;
  }
}
