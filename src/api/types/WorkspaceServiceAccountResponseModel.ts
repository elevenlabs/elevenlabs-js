import * as core from '../../core';
import {
  WorkspaceApiKeyResponseModel,
  workspaceApiKeyResponseModel,
} from './WorkspaceApiKeyResponseModel';
import {
  DefaultSharingGroupResponseModel,
  defaultSharingGroupResponseModel,
} from './DefaultSharingGroupResponseModel';

export interface WorkspaceServiceAccountResponseModel {
  serviceAccountUserId: string;
  name: string;
  createdAtUnix?: number;
  apiKeys: WorkspaceApiKeyResponseModel[];
  defaultSharingGroups?: DefaultSharingGroupResponseModel[];
}
/**
 * zurg schema for the WorkspaceServiceAccountResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceServiceAccountResponseModel: core.serialization.Schema<
  any,
  WorkspaceServiceAccountResponseModel
> = core.serialization.object({
  serviceAccountUserId: core.serialization.property(
    'service_account_user_id',
    core.serialization.string(),
  ),
  name: core.serialization.string(),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
  apiKeys: core.serialization.property(
    'api-keys',
    core.serialization.list(core.serialization.lazy(() => workspaceApiKeyResponseModel)),
  ),
  defaultSharingGroups: core.serialization.property(
    'default_sharing_groups',
    core.serialization
      .list(core.serialization.lazy(() => defaultSharingGroupResponseModel))
      .optional(),
  ),
});
export const workspaceServiceAccountResponseModelResponse = workspaceServiceAccountResponseModel;
export const workspaceServiceAccountResponseModelRequest = workspaceServiceAccountResponseModel;
