import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceApiKeyResponseModelRequest,
  workspaceApiKeyResponseModelResponse,
} from '../../api/types/WorkspaceApiKeyResponseModel';
import type { LockReason } from './LockReason';
import type { PermissionType } from './PermissionType';
import type { PlatformLimits } from './PlatformLimits';

export const WorkspaceApiKeyResponseModel: core.serialization.Schema<
  WorkspaceApiKeyResponseModel.Raw,
  ElevenLabs.WorkspaceApiKeyResponseModel
> = workspaceApiKeyResponseModelResponse;

export declare namespace WorkspaceApiKeyResponseModel {
  export interface Raw {
    name: string;
    hint: string;
    key_id: string;
    service_account_user_id: string;
    created_at_unix?: number | null;
    is_disabled?: boolean | null;
    permissions?: PermissionType.Raw[] | null;
    disable_reason?: LockReason.Raw | null;
    character_limit?: number | null;
    character_count?: number | null;
    hashed_xi_api_key: string;
    allowed_ips?: string[] | null;
    third_party_disable_allowed?: boolean | null;
    platform_limits?: PlatformLimits.Raw | null;
    expires_at_unix?: number | null;
  }
}
