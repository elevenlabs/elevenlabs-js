import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { convAiWorkspaceStoredSecretConfigType } from '../../api/types/ConvAiWorkspaceStoredSecretConfigType';

export const ConvAiWorkspaceStoredSecretConfigType: core.serialization.Schema<
  ConvAiWorkspaceStoredSecretConfigType.Raw,
  ElevenLabs.ConvAiWorkspaceStoredSecretConfigType
> = convAiWorkspaceStoredSecretConfigType;

export declare namespace ConvAiWorkspaceStoredSecretConfigType {
  export type Raw = 'stored';
}
