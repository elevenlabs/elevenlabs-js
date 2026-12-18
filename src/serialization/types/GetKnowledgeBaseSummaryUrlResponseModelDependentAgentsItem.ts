import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItemRequest,
  getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItemResponse,
} from '../../api/types/GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem: core.serialization.Schema<
  GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem
> = getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItemResponse;

export declare namespace GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem {
  export type Raw =
    | GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Available
    | GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
