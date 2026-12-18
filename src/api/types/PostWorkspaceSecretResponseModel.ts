import * as core from '../../core';
import {
  PostWorkspaceSecretResponseModelType,
  postWorkspaceSecretResponseModelType,
} from './PostWorkspaceSecretResponseModelType';

export interface PostWorkspaceSecretResponseModel {
  type: PostWorkspaceSecretResponseModelType;
  secretId: string;
  name: string;
}
/**
 * zurg schema for the PostWorkspaceSecretResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postWorkspaceSecretResponseModel: core.serialization.Schema<
  any,
  PostWorkspaceSecretResponseModel
> = core.serialization.object({
  type: core.serialization.lazy(() => postWorkspaceSecretResponseModelType),
  secretId: core.serialization.property('secret_id', core.serialization.string()),
  name: core.serialization.string(),
});
export const postWorkspaceSecretResponseModelResponse = postWorkspaceSecretResponseModel;
export const postWorkspaceSecretResponseModelRequest = postWorkspaceSecretResponseModel;
