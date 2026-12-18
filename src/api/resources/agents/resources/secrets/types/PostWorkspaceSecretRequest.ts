import * as core from '../../../../../../core';
import {
  PostWorkspaceSecretRequestType,
  postWorkspaceSecretRequestType,
} from './PostWorkspaceSecretRequestType';

export interface PostWorkspaceSecretRequest {
  type?: PostWorkspaceSecretRequestType;
  name: string;
  value: string;
}
/**
 * zurg schema for the PostWorkspaceSecretRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postWorkspaceSecretRequest: core.serialization.Schema<
  any,
  PostWorkspaceSecretRequest
> = core.serialization.object({
  type: core.serialization.lazy(() => postWorkspaceSecretRequestType).optional(),
  name: core.serialization.string(),
  value: core.serialization.string(),
});
export const postWorkspaceSecretRequestResponse = postWorkspaceSecretRequest;
export const postWorkspaceSecretRequestRequest = postWorkspaceSecretRequest;
