import * as core from '../../core';
import {
  DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier,
  dependentAvailableAgentIdentifier,
} from './DependentAvailableAgentIdentifier';
import {
  DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier,
  dependentUnknownAgentIdentifier,
} from './DependentUnknownAgentIdentifier';

export type GetSecretDependenciesResponseModelDependenciesOneItem =
  | GetSecretDependenciesResponseModelDependenciesOneItem.Available
  | GetSecretDependenciesResponseModelDependenciesOneItem.Unknown;

export namespace GetSecretDependenciesResponseModelDependenciesOneItem {
  export interface Available extends _DependentAvailableAgentIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier {
    type: 'unknown';
  }
}

export const getSecretDependenciesResponseModelDependenciesOneItem: core.serialization.Schema<
  any,
  GetSecretDependenciesResponseModelDependenciesOneItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () => dependentAvailableAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => dependentUnknownAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getSecretDependenciesResponseModelDependenciesOneItemResponse =
  getSecretDependenciesResponseModelDependenciesOneItem;
export const getSecretDependenciesResponseModelDependenciesOneItemRequest =
  getSecretDependenciesResponseModelDependenciesOneItem;
