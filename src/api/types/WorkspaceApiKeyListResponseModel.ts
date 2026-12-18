import * as core from '../../core';
import {
  WorkspaceApiKeyResponseModel,
  workspaceApiKeyResponseModel,
} from './WorkspaceApiKeyResponseModel';

export interface WorkspaceApiKeyListResponseModel {
  apiKeys: WorkspaceApiKeyResponseModel[];
}
/**
 * zurg schema for the WorkspaceApiKeyListResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceApiKeyListResponseModel: core.serialization.Schema<
  any,
  WorkspaceApiKeyListResponseModel
> = core.serialization.object({
  apiKeys: core.serialization.property(
    'api-keys',
    core.serialization.list(core.serialization.lazy(() => workspaceApiKeyResponseModel)),
  ),
});
export const workspaceApiKeyListResponseModelResponse = workspaceApiKeyListResponseModel;
export const workspaceApiKeyListResponseModelRequest = workspaceApiKeyListResponseModel;
