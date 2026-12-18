import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getWorkspaceSecretsResponseModelRequest,
  getWorkspaceSecretsResponseModelResponse,
} from '../../api/types/GetWorkspaceSecretsResponseModel';
import type { ConvAiWorkspaceStoredSecretConfig } from './ConvAiWorkspaceStoredSecretConfig';

export const GetWorkspaceSecretsResponseModel: core.serialization.Schema<
  GetWorkspaceSecretsResponseModel.Raw,
  ElevenLabs.GetWorkspaceSecretsResponseModel
> = getWorkspaceSecretsResponseModelResponse;

export declare namespace GetWorkspaceSecretsResponseModel {
  export interface Raw {
    secrets: ConvAiWorkspaceStoredSecretConfig.Raw[];
    next_cursor?: string | null;
  }
}
