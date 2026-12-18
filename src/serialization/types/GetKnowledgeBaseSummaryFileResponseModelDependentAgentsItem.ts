import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryFileResponseModelDependentAgentsItemRequest,
  getKnowledgeBaseSummaryFileResponseModelDependentAgentsItemResponse,
} from '../../api/types/GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem: core.serialization.Schema<
  GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem
> = getKnowledgeBaseSummaryFileResponseModelDependentAgentsItemResponse;

export declare namespace GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem {
  export type Raw =
    | GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem.Available
    | GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
