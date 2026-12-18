import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSecretDependenciesResponseModelDependenciesZeroItemRequest,
  getSecretDependenciesResponseModelDependenciesZeroItemResponse,
} from '../../api/types/GetSecretDependenciesResponseModelDependenciesZeroItem';
import type { DependentAvailableToolIdentifier as _DependentAvailableToolIdentifier } from './DependentAvailableToolIdentifier';
import type { DependentUnknownToolIdentifier as _DependentUnknownToolIdentifier } from './DependentUnknownToolIdentifier';

export const GetSecretDependenciesResponseModelDependenciesZeroItem: core.serialization.Schema<
  GetSecretDependenciesResponseModelDependenciesZeroItem.Raw,
  ElevenLabs.GetSecretDependenciesResponseModelDependenciesZeroItem
> = getSecretDependenciesResponseModelDependenciesZeroItemResponse;

export declare namespace GetSecretDependenciesResponseModelDependenciesZeroItem {
  export type Raw =
    | GetSecretDependenciesResponseModelDependenciesZeroItem.Available
    | GetSecretDependenciesResponseModelDependenciesZeroItem.Unknown;

  export interface Available extends _DependentAvailableToolIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownToolIdentifier.Raw {
    type: 'unknown';
  }
}
