import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getToolDependentAgentsResponseModelAgentsItemRequest,
  getToolDependentAgentsResponseModelAgentsItemResponse,
} from '../../api/types/GetToolDependentAgentsResponseModelAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetToolDependentAgentsResponseModelAgentsItem: core.serialization.Schema<
  GetToolDependentAgentsResponseModelAgentsItem.Raw,
  ElevenLabs.GetToolDependentAgentsResponseModelAgentsItem
> = getToolDependentAgentsResponseModelAgentsItemResponse;

export declare namespace GetToolDependentAgentsResponseModelAgentsItem {
  export type Raw =
    | GetToolDependentAgentsResponseModelAgentsItem.Available
    | GetToolDependentAgentsResponseModelAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
