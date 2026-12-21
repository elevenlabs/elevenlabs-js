import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiStoredSecretDependenciesMcpServersItemRequest,
  convAiStoredSecretDependenciesMcpServersItemResponse,
} from '../../api/types/ConvAiStoredSecretDependenciesMcpServersItem';
import type { DependentAvailableMcpServerIdentifier as _DependentAvailableMcpServerIdentifier } from './DependentAvailableMcpServerIdentifier';
import type { DependentUnknownMcpServerIdentifier as _DependentUnknownMcpServerIdentifier } from './DependentUnknownMcpServerIdentifier';

export const ConvAiStoredSecretDependenciesMcpServersItem: core.serialization.Schema<
  ConvAiStoredSecretDependenciesMcpServersItem.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesMcpServersItem
> = convAiStoredSecretDependenciesMcpServersItemResponse;

export declare namespace ConvAiStoredSecretDependenciesMcpServersItem {
  export type Raw =
    | ConvAiStoredSecretDependenciesMcpServersItem.Available
    | ConvAiStoredSecretDependenciesMcpServersItem.Unknown;

  export interface Available extends _DependentAvailableMcpServerIdentifier.Raw {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownMcpServerIdentifier.Raw {
    type: 'unknown';
  }
}
