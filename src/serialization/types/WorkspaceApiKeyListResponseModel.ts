import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceApiKeyListResponseModelRequest,
  workspaceApiKeyListResponseModelResponse,
} from '../../api/types/WorkspaceApiKeyListResponseModel';
import type { WorkspaceApiKeyResponseModel } from './WorkspaceApiKeyResponseModel';

export const WorkspaceApiKeyListResponseModel: core.serialization.Schema<
  WorkspaceApiKeyListResponseModel.Raw,
  ElevenLabs.WorkspaceApiKeyListResponseModel
> = workspaceApiKeyListResponseModelResponse;

export declare namespace WorkspaceApiKeyListResponseModel {
  export interface Raw {
    'api-keys': WorkspaceApiKeyResponseModel.Raw[];
  }
}
