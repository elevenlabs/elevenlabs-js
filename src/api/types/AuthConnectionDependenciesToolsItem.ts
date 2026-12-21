import * as core from '../../core';
import {
  DependentAvailableToolIdentifier as _DependentAvailableToolIdentifier,
  dependentAvailableToolIdentifier,
} from './DependentAvailableToolIdentifier';
import {
  DependentUnknownToolIdentifier as _DependentUnknownToolIdentifier,
  dependentUnknownToolIdentifier,
} from './DependentUnknownToolIdentifier';

export type AuthConnectionDependenciesToolsItem =
  | AuthConnectionDependenciesToolsItem.Available
  | AuthConnectionDependenciesToolsItem.Unknown;

export namespace AuthConnectionDependenciesToolsItem {
  export interface Available extends _DependentAvailableToolIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownToolIdentifier {
    type: 'unknown';
  }
}

export const authConnectionDependenciesToolsItem: core.serialization.Schema<
  any,
  AuthConnectionDependenciesToolsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () => dependentAvailableToolIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => dependentUnknownToolIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const authConnectionDependenciesToolsItemResponse = authConnectionDependenciesToolsItem;
export const authConnectionDependenciesToolsItemRequest = authConnectionDependenciesToolsItem;
