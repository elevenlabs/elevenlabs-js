import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiStoredSecretDependenciesAgentsItemRequest,
  convAiStoredSecretDependenciesAgentsItemResponse,
} from '../../api/types/ConvAiStoredSecretDependenciesAgentsItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const ConvAiStoredSecretDependenciesAgentsItem: core.serialization.Schema<
  ConvAiStoredSecretDependenciesAgentsItem.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesAgentsItem
> = convAiStoredSecretDependenciesAgentsItemResponse;

export declare namespace ConvAiStoredSecretDependenciesAgentsItem {
  export type Raw =
    | ConvAiStoredSecretDependenciesAgentsItem.Available
    | ConvAiStoredSecretDependenciesAgentsItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
