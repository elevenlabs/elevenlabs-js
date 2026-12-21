import * as core from '../../core';

export interface WorkspaceCreateApiKeyResponseModel {
  xiApiKey: string;
  keyId: string;
}
/**
 * zurg schema for the WorkspaceCreateApiKeyResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceCreateApiKeyResponseModel: core.serialization.Schema<
  any,
  WorkspaceCreateApiKeyResponseModel
> = core.serialization.object({
  xiApiKey: core.serialization.property('xi-api-key', core.serialization.string()),
  keyId: core.serialization.property('key_id', core.serialization.string()),
});
export const workspaceCreateApiKeyResponseModelResponse = workspaceCreateApiKeyResponseModel;
export const workspaceCreateApiKeyResponseModelRequest = workspaceCreateApiKeyResponseModel;
