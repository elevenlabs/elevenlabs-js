import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSecretDependenciesResponseModelDependenciesOneItemRequest,
  getSecretDependenciesResponseModelDependenciesOneItemResponse,
} from '../../api/types/GetSecretDependenciesResponseModelDependenciesOneItem';
import type { DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier } from './DependentAvailableAgentIdentifier';
import type { DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier } from './DependentUnknownAgentIdentifier';

export const GetSecretDependenciesResponseModelDependenciesOneItem: core.serialization.Schema<
  GetSecretDependenciesResponseModelDependenciesOneItem.Raw,
  ElevenLabs.GetSecretDependenciesResponseModelDependenciesOneItem
> = getSecretDependenciesResponseModelDependenciesOneItemResponse;

export declare namespace GetSecretDependenciesResponseModelDependenciesOneItem {
  export type Raw =
    | GetSecretDependenciesResponseModelDependenciesOneItem.Available
    | GetSecretDependenciesResponseModelDependenciesOneItem.Unknown;

  export interface Available extends _DependentAvailableAgentIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier.Raw {
    type: 'unknown';
  }
}
