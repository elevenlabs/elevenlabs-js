import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  authConnectionDependenciesMcpServersItemRequest,
  authConnectionDependenciesMcpServersItemResponse,
} from '../../api/types/AuthConnectionDependenciesMcpServersItem';
import type { DependentAvailableMcpServerIdentifier as _DependentAvailableMcpServerIdentifier } from './DependentAvailableMcpServerIdentifier';
import type { DependentUnknownMcpServerIdentifier as _DependentUnknownMcpServerIdentifier } from './DependentUnknownMcpServerIdentifier';

export const AuthConnectionDependenciesMcpServersItem: core.serialization.Schema<
  AuthConnectionDependenciesMcpServersItem.Raw,
  ElevenLabs.AuthConnectionDependenciesMcpServersItem
> = authConnectionDependenciesMcpServersItemResponse;

export declare namespace AuthConnectionDependenciesMcpServersItem {
  export type Raw =
    | AuthConnectionDependenciesMcpServersItem.Available
    | AuthConnectionDependenciesMcpServersItem.Unknown;

  export interface Available extends _DependentAvailableMcpServerIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownMcpServerIdentifier.Raw {
    type: 'unknown';
  }
}
