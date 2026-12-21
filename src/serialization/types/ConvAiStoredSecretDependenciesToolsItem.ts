import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiStoredSecretDependenciesToolsItemRequest,
  convAiStoredSecretDependenciesToolsItemResponse,
} from '../../api/types/ConvAiStoredSecretDependenciesToolsItem';
import type { DependentAvailableToolIdentifier as _DependentAvailableToolIdentifier } from './DependentAvailableToolIdentifier';
import type { DependentUnknownToolIdentifier as _DependentUnknownToolIdentifier } from './DependentUnknownToolIdentifier';

export const ConvAiStoredSecretDependenciesToolsItem: core.serialization.Schema<
  ConvAiStoredSecretDependenciesToolsItem.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesToolsItem
> = convAiStoredSecretDependenciesToolsItemResponse;

export declare namespace ConvAiStoredSecretDependenciesToolsItem {
  export type Raw =
    | ConvAiStoredSecretDependenciesToolsItem.Available
    | ConvAiStoredSecretDependenciesToolsItem.Unknown;

  export interface Available extends _DependentAvailableToolIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownToolIdentifier.Raw {
    type: 'unknown';
  }
}
