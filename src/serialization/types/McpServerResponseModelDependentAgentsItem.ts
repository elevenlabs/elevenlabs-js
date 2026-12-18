import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerResponseModelDependentAgentsItemRequest,
  mcpServerResponseModelDependentAgentsItemResponse,
} from '../../api/types/McpServerResponseModelDependentAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const McpServerResponseModelDependentAgentsItem: core.serialization.Schema<
  McpServerResponseModelDependentAgentsItem.Raw,
  ElevenLabs.McpServerResponseModelDependentAgentsItem
> = mcpServerResponseModelDependentAgentsItemResponse;

export declare namespace McpServerResponseModelDependentAgentsItem {
  export type Raw =
    | McpServerResponseModelDependentAgentsItem.Available
    | McpServerResponseModelDependentAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
