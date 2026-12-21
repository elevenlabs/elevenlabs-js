import * as core from '../../core';
import { WorkspaceGroupPermission, workspaceGroupPermission } from './WorkspaceGroupPermission';
import {
  WorkspaceGroupResponseModelGroupUsageLimit,
  workspaceGroupResponseModelGroupUsageLimit,
} from './WorkspaceGroupResponseModelGroupUsageLimit';
import {
  WorkspaceGroupResponseModelGroupPvcLimit,
  workspaceGroupResponseModelGroupPvcLimit,
} from './WorkspaceGroupResponseModelGroupPvcLimit';
import {
  WorkspaceGroupResponseModelGroupConcurrencyLimit,
  workspaceGroupResponseModelGroupConcurrencyLimit,
} from './WorkspaceGroupResponseModelGroupConcurrencyLimit';
import {
  WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit,
  workspaceGroupResponseModelGroupDubbingConcurrencyLimit,
} from './WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit';
import {
  WorkspaceGroupResponseModelGroupMusicConcurrencyLimit,
  workspaceGroupResponseModelGroupMusicConcurrencyLimit,
} from './WorkspaceGroupResponseModelGroupMusicConcurrencyLimit';
import { ScimGroupResponseModel, scimGroupResponseModel } from './ScimGroupResponseModel';

export interface WorkspaceGroupResponseModel {
  name: string;
  id: string;
  members: string[];
  permissions?: WorkspaceGroupPermission[];
  groupUsageLimit?: WorkspaceGroupResponseModelGroupUsageLimit;
  groupPvcLimit?: WorkspaceGroupResponseModelGroupPvcLimit;
  groupConcurrencyLimit?: WorkspaceGroupResponseModelGroupConcurrencyLimit;
  groupDubbingConcurrencyLimit?: WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit;
  groupMusicConcurrencyLimit?: WorkspaceGroupResponseModelGroupMusicConcurrencyLimit;
  characterCount?: number;
  isScimSynced?: boolean;
  scimGroup?: ScimGroupResponseModel;
  scimFrozen?: boolean;
}
/**
 * zurg schema for the WorkspaceGroupResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceGroupResponseModel: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModel
> = core.serialization.object({
  name: core.serialization.string(),
  id: core.serialization.string(),
  members: core.serialization.list(core.serialization.string()),
  permissions: core.serialization
    .list(core.serialization.lazy(() => workspaceGroupPermission))
    .optional(),
  groupUsageLimit: core.serialization.property(
    'group_usage_limit',
    core.serialization.lazy(() => workspaceGroupResponseModelGroupUsageLimit).optional(),
  ),
  groupPvcLimit: core.serialization.property(
    'group_pvc_limit',
    core.serialization.lazy(() => workspaceGroupResponseModelGroupPvcLimit).optional(),
  ),
  groupConcurrencyLimit: core.serialization.property(
    'group_concurrency_limit',
    core.serialization.lazy(() => workspaceGroupResponseModelGroupConcurrencyLimit).optional(),
  ),
  groupDubbingConcurrencyLimit: core.serialization.property(
    'group_dubbing_concurrency_limit',
    core.serialization
      .lazy(() => workspaceGroupResponseModelGroupDubbingConcurrencyLimit)
      .optional(),
  ),
  groupMusicConcurrencyLimit: core.serialization.property(
    'group_music_concurrency_limit',
    core.serialization.lazy(() => workspaceGroupResponseModelGroupMusicConcurrencyLimit).optional(),
  ),
  characterCount: core.serialization.property(
    'character_count',
    core.serialization.number().optional(),
  ),
  isScimSynced: core.serialization.property(
    'is_scim_synced',
    core.serialization.boolean().optional(),
  ),
  scimGroup: core.serialization.property(
    'scim_group',
    core.serialization.lazy(() => scimGroupResponseModel).optional(),
  ),
  scimFrozen: core.serialization.property('scim_frozen', core.serialization.boolean().optional()),
});
export const workspaceGroupResponseModelResponse = workspaceGroupResponseModel;
export const workspaceGroupResponseModelRequest = workspaceGroupResponseModel;
