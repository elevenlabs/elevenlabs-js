import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemRequest,
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemResponse,
} from '../../api/types/GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem: core.serialization.Schema<
  GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem
> = getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemResponse;

export declare namespace GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem {
  export type Raw =
    | GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem.Available
    | GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
