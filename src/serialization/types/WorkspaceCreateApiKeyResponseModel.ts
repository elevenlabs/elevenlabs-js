import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceCreateApiKeyResponseModelRequest,
  workspaceCreateApiKeyResponseModelResponse,
} from '../../api/types/WorkspaceCreateApiKeyResponseModel';

export const WorkspaceCreateApiKeyResponseModel: core.serialization.Schema<
  WorkspaceCreateApiKeyResponseModel.Raw,
  ElevenLabs.WorkspaceCreateApiKeyResponseModel
> = workspaceCreateApiKeyResponseModelResponse;

export declare namespace WorkspaceCreateApiKeyResponseModel {
  export interface Raw {
    'xi-api-key': string;
    key_id: string;
  }
}
