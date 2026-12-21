import * as core from '../../core';
import {
  DependentAvailableMcpServerIdentifier as _DependentAvailableMcpServerIdentifier,
  dependentAvailableMcpServerIdentifier,
} from './DependentAvailableMcpServerIdentifier';
import {
  DependentUnknownMcpServerIdentifier as _DependentUnknownMcpServerIdentifier,
  dependentUnknownMcpServerIdentifier,
} from './DependentUnknownMcpServerIdentifier';

export type ConvAiStoredSecretDependenciesMcpServersItem =
  | ConvAiStoredSecretDependenciesMcpServersItem.Available
  | ConvAiStoredSecretDependenciesMcpServersItem.Unknown;

export namespace ConvAiStoredSecretDependenciesMcpServersItem {
  export interface Available extends _DependentAvailableMcpServerIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownMcpServerIdentifier {
    type: 'unknown';
  }
}

export const convAiStoredSecretDependenciesMcpServersItem: core.serialization.Schema<
  any,
  ConvAiStoredSecretDependenciesMcpServersItem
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
export const convAiStoredSecretDependenciesMcpServersItemResponse =
  convAiStoredSecretDependenciesMcpServersItem;
export const convAiStoredSecretDependenciesMcpServersItemRequest =
  convAiStoredSecretDependenciesMcpServersItem;
