import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiWorkspaceStoredSecretConfigRequest,
  convAiWorkspaceStoredSecretConfigResponse,
} from '../../api/types/ConvAiWorkspaceStoredSecretConfig';
import type { ConvAiStoredSecretDependencies } from './ConvAiStoredSecretDependencies';
import type { ConvAiWorkspaceStoredSecretConfigType } from './ConvAiWorkspaceStoredSecretConfigType';

export const ConvAiWorkspaceStoredSecretConfig: core.serialization.Schema<
  ConvAiWorkspaceStoredSecretConfig.Raw,
  ElevenLabs.ConvAiWorkspaceStoredSecretConfig
> = convAiWorkspaceStoredSecretConfigResponse;

export declare namespace ConvAiWorkspaceStoredSecretConfig {
  export interface Raw {
    type: ConvAiWorkspaceStoredSecretConfigType.Raw;
    secret_id: string;
    name: string;
    used_by: ConvAiStoredSecretDependencies.Raw;
  }
}
