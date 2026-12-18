import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryTextResponseModelDependentAgentsItemRequest,
  getKnowledgeBaseSummaryTextResponseModelDependentAgentsItemResponse,
} from '../../api/types/GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem: core.serialization.Schema<
  GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem
> = getKnowledgeBaseSummaryTextResponseModelDependentAgentsItemResponse;

export declare namespace GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem {
  export type Raw =
    | GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Available
    | GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
