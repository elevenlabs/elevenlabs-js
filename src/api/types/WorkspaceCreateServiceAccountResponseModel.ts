import * as core from '../../core';

export interface WorkspaceCreateServiceAccountResponseModel {
  serviceAccountUserId: string;
}
/**
 * zurg schema for the WorkspaceCreateServiceAccountResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceCreateServiceAccountResponseModel: core.serialization.Schema<
  any,
  WorkspaceCreateServiceAccountResponseModel
> = core.serialization.object({
  serviceAccountUserId: core.serialization.property(
    'service-account-user-id',
    core.serialization.string(),
  ),
});
export const workspaceCreateServiceAccountResponseModelResponse =
  workspaceCreateServiceAccountResponseModel;
export const workspaceCreateServiceAccountResponseModelRequest =
  workspaceCreateServiceAccountResponseModel;
