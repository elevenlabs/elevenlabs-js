import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceServiceAccountResponseModelRequest,
  workspaceServiceAccountResponseModelResponse,
} from '../../api/types/WorkspaceServiceAccountResponseModel';
import type { DefaultSharingGroupResponseModel } from './DefaultSharingGroupResponseModel';
import type { WorkspaceApiKeyResponseModel } from './WorkspaceApiKeyResponseModel';

export const WorkspaceServiceAccountResponseModel: core.serialization.Schema<
  WorkspaceServiceAccountResponseModel.Raw,
  ElevenLabs.WorkspaceServiceAccountResponseModel
> = workspaceServiceAccountResponseModelResponse;

export declare namespace WorkspaceServiceAccountResponseModel {
  export interface Raw {
    service_account_user_id: string;
    name: string;
    created_at_unix?: number | null;
    'api-keys': WorkspaceApiKeyResponseModel.Raw[];
    default_sharing_groups?: DefaultSharingGroupResponseModel.Raw[] | null;
  }
}
