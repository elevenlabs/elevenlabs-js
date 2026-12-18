import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  authConnectionDependenciesToolsItemRequest,
  authConnectionDependenciesToolsItemResponse,
} from '../../api/types/AuthConnectionDependenciesToolsItem';
import type { DependentAvailableToolIdentifier as _DependentAvailableToolIdentifier } from './DependentAvailableToolIdentifier';
import type { DependentUnknownToolIdentifier as _DependentUnknownToolIdentifier } from './DependentUnknownToolIdentifier';

export const AuthConnectionDependenciesToolsItem: core.serialization.Schema<
  AuthConnectionDependenciesToolsItem.Raw,
  ElevenLabs.AuthConnectionDependenciesToolsItem
> = authConnectionDependenciesToolsItemResponse;

export declare namespace AuthConnectionDependenciesToolsItem {
  export type Raw =
    | AuthConnectionDependenciesToolsItem.Available
    | AuthConnectionDependenciesToolsItem.Unknown;

  export interface Available extends _DependentAvailableToolIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownToolIdentifier.Raw {
    type: 'unknown';
  }
}
