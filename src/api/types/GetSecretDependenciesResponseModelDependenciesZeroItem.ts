import * as core from '../../core';
import {
  DependentAvailableToolIdentifier as _DependentAvailableToolIdentifier,
  dependentAvailableToolIdentifier,
} from './DependentAvailableToolIdentifier';
import {
  DependentUnknownToolIdentifier as _DependentUnknownToolIdentifier,
  dependentUnknownToolIdentifier,
} from './DependentUnknownToolIdentifier';

export type GetSecretDependenciesResponseModelDependenciesZeroItem =
  | GetSecretDependenciesResponseModelDependenciesZeroItem.Available
  | GetSecretDependenciesResponseModelDependenciesZeroItem.Unknown;

export namespace GetSecretDependenciesResponseModelDependenciesZeroItem {
  export interface Available extends _DependentAvailableToolIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownToolIdentifier {
    type: 'unknown';
  }
}

export const getSecretDependenciesResponseModelDependenciesZeroItem: core.serialization.Schema<
  any,
  GetSecretDependenciesResponseModelDependenciesZeroItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () => dependentAvailableToolIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => dependentUnknownToolIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getSecretDependenciesResponseModelDependenciesZeroItemResponse =
  getSecretDependenciesResponseModelDependenciesZeroItem;
export const getSecretDependenciesResponseModelDependenciesZeroItemRequest =
  getSecretDependenciesResponseModelDependenciesZeroItem;
