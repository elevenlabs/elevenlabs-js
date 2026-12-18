import * as core from '../../core';

export interface ResellerWorkspaceSoftDeleteResponse {
  workspaceId: string;
  /** Always true: the workspace no longer appears in the reseller's workspace list. */
  isDeleted: boolean;
}
/**
 * zurg schema for the ResellerWorkspaceSoftDeleteResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspaceSoftDeleteResponse: core.serialization.Schema<
  any,
  ResellerWorkspaceSoftDeleteResponse
> = core.serialization.object({
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  isDeleted: core.serialization.property('is_deleted', core.serialization.boolean()),
});
export const resellerWorkspaceSoftDeleteResponseResponse = resellerWorkspaceSoftDeleteResponse;
export const resellerWorkspaceSoftDeleteResponseRequest = resellerWorkspaceSoftDeleteResponse;
