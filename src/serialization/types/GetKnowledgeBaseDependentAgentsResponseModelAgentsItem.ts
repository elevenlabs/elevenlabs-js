import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseDependentAgentsResponseModelAgentsItemRequest,
  getKnowledgeBaseDependentAgentsResponseModelAgentsItemResponse,
} from '../../api/types/GetKnowledgeBaseDependentAgentsResponseModelAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetKnowledgeBaseDependentAgentsResponseModelAgentsItem: core.serialization.Schema<
  GetKnowledgeBaseDependentAgentsResponseModelAgentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModelAgentsItem
> = getKnowledgeBaseDependentAgentsResponseModelAgentsItemResponse;

export declare namespace GetKnowledgeBaseDependentAgentsResponseModelAgentsItem {
  export type Raw =
    | GetKnowledgeBaseDependentAgentsResponseModelAgentsItem.Available
    | GetKnowledgeBaseDependentAgentsResponseModelAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
