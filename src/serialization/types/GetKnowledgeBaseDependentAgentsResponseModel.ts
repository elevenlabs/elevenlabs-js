import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseDependentAgentsResponseModelRequest,
  getKnowledgeBaseDependentAgentsResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseDependentAgentsResponseModel';
import type { DependentBranchInfo } from './DependentBranchInfo';
import type { GetKnowledgeBaseDependentAgentsResponseModelAgentsItem } from './GetKnowledgeBaseDependentAgentsResponseModelAgentsItem';

export const GetKnowledgeBaseDependentAgentsResponseModel: core.serialization.Schema<
  GetKnowledgeBaseDependentAgentsResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel
> = getKnowledgeBaseDependentAgentsResponseModelResponse;

export declare namespace GetKnowledgeBaseDependentAgentsResponseModel {
  export interface Raw {
    agents: GetKnowledgeBaseDependentAgentsResponseModelAgentsItem.Raw[];
    branches?: DependentBranchInfo.Raw[] | null;
    next_cursor?: string | null;
    has_more: boolean;
  }
}
