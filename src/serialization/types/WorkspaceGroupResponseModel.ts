import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelRequest,
  workspaceGroupResponseModelResponse,
} from '../../api/types/WorkspaceGroupResponseModel';
import type { ScimGroupResponseModel } from './ScimGroupResponseModel';
import type { WorkspaceGroupPermission } from './WorkspaceGroupPermission';
import type { WorkspaceGroupResponseModelGroupConcurrencyLimit } from './WorkspaceGroupResponseModelGroupConcurrencyLimit';
import type { WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit } from './WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit';
import type { WorkspaceGroupResponseModelGroupMusicConcurrencyLimit } from './WorkspaceGroupResponseModelGroupMusicConcurrencyLimit';
import type { WorkspaceGroupResponseModelGroupPvcLimit } from './WorkspaceGroupResponseModelGroupPvcLimit';
import type { WorkspaceGroupResponseModelGroupUsageLimit } from './WorkspaceGroupResponseModelGroupUsageLimit';

export const WorkspaceGroupResponseModel: core.serialization.Schema<
  WorkspaceGroupResponseModel.Raw,
  ElevenLabs.WorkspaceGroupResponseModel
> = workspaceGroupResponseModelResponse;

export declare namespace WorkspaceGroupResponseModel {
  export interface Raw {
    name: string;
    id: string;
    members: string[];
    permissions: WorkspaceGroupPermission.Raw[] | null;
    group_usage_limit?: WorkspaceGroupResponseModelGroupUsageLimit.Raw | null;
    group_pvc_limit?: WorkspaceGroupResponseModelGroupPvcLimit.Raw | null;
    group_concurrency_limit?: WorkspaceGroupResponseModelGroupConcurrencyLimit.Raw | null;
    group_dubbing_concurrency_limit?: WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit.Raw | null;
    group_music_concurrency_limit?: WorkspaceGroupResponseModelGroupMusicConcurrencyLimit.Raw | null;
    character_count?: number | null;
    is_scim_synced?: boolean | null;
    scim_group?: ScimGroupResponseModel.Raw | null;
    scim_frozen?: boolean | null;
  }
}
