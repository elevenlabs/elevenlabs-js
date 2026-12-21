import * as core from '../../core';
import {
  WorkspaceServiceAccountResponseModel,
  workspaceServiceAccountResponseModel,
} from './WorkspaceServiceAccountResponseModel';

export interface WorkspaceServiceAccountListResponseModel {
  serviceAccounts: WorkspaceServiceAccountResponseModel[];
}
/**
 * zurg schema for the WorkspaceServiceAccountListResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceServiceAccountListResponseModel: core.serialization.Schema<
  any,
  WorkspaceServiceAccountListResponseModel
> = core.serialization.object({
  serviceAccounts: core.serialization.property(
    'service-accounts',
    core.serialization.list(core.serialization.lazy(() => workspaceServiceAccountResponseModel)),
  ),
});
export const workspaceServiceAccountListResponseModelResponse =
  workspaceServiceAccountListResponseModel;
export const workspaceServiceAccountListResponseModelRequest =
  workspaceServiceAccountListResponseModel;
