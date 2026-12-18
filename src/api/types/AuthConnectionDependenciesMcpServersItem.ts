import * as core from '../../core';
import {
  DependentAvailableMcpServerIdentifier as _DependentAvailableMcpServerIdentifier,
  dependentAvailableMcpServerIdentifier,
} from './DependentAvailableMcpServerIdentifier';
import {
  DependentUnknownMcpServerIdentifier as _DependentUnknownMcpServerIdentifier,
  dependentUnknownMcpServerIdentifier,
} from './DependentUnknownMcpServerIdentifier';

export type AuthConnectionDependenciesMcpServersItem =
  | AuthConnectionDependenciesMcpServersItem.Available
  | AuthConnectionDependenciesMcpServersItem.Unknown;

export namespace AuthConnectionDependenciesMcpServersItem {
  export interface Available extends _DependentAvailableMcpServerIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownMcpServerIdentifier {
    type: 'unknown';
  }
}

export const authConnectionDependenciesMcpServersItem: core.serialization.Schema<
  any,
  AuthConnectionDependenciesMcpServersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () =>
      dependentAvailableMcpServerIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () =>
      dependentUnknownMcpServerIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const authConnectionDependenciesMcpServersItemResponse =
  authConnectionDependenciesMcpServersItem;
export const authConnectionDependenciesMcpServersItemRequest =
  authConnectionDependenciesMcpServersItem;
