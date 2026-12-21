import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAnalysisItemDependentAgentsResponseModelAgentsItemRequest,
  getAnalysisItemDependentAgentsResponseModelAgentsItemResponse,
} from '../../api/types/GetAnalysisItemDependentAgentsResponseModelAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetAnalysisItemDependentAgentsResponseModelAgentsItem: core.serialization.Schema<
  GetAnalysisItemDependentAgentsResponseModelAgentsItem.Raw,
  ElevenLabs.GetAnalysisItemDependentAgentsResponseModelAgentsItem
> = getAnalysisItemDependentAgentsResponseModelAgentsItemResponse;

export declare namespace GetAnalysisItemDependentAgentsResponseModelAgentsItem {
  export type Raw =
    | GetAnalysisItemDependentAgentsResponseModelAgentsItem.Available
    | GetAnalysisItemDependentAgentsResponseModelAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
