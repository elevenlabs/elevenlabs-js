import * as core from '../../../../../../core';

export interface UpdateResellerWorkspaceRequest {
  /** Replaces the workspace's whole metadata map; send `{}` to clear it. Omitted leaves it unchanged. */
  metadata?: Record<string, string>;
}
/**
 * zurg schema for the UpdateResellerWorkspaceRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateResellerWorkspaceRequest: core.serialization.Schema<
  any,
  UpdateResellerWorkspaceRequest
> = core.serialization.object({
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
});
export const updateResellerWorkspaceRequestResponse = updateResellerWorkspaceRequest;
export const updateResellerWorkspaceRequestRequest = updateResellerWorkspaceRequest;
