import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentSubagentDependentsResponseModelAgentsItemRequest,
  getAgentSubagentDependentsResponseModelAgentsItemResponse,
} from '../../api/types/GetAgentSubagentDependentsResponseModelAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetAgentSubagentDependentsResponseModelAgentsItem: core.serialization.Schema<
  GetAgentSubagentDependentsResponseModelAgentsItem.Raw,
  ElevenLabs.GetAgentSubagentDependentsResponseModelAgentsItem
> = getAgentSubagentDependentsResponseModelAgentsItemResponse;

export declare namespace GetAgentSubagentDependentsResponseModelAgentsItem {
  export type Raw =
    | GetAgentSubagentDependentsResponseModelAgentsItem.Available
    | GetAgentSubagentDependentsResponseModelAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
