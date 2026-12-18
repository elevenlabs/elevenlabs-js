import * as core from '../../core';

export interface UpdateWorkspaceGroupUsageLimitResponseModel {
  /** The status of the workspace group usage limit update request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the UpdateWorkspaceGroupUsageLimitResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateWorkspaceGroupUsageLimitResponseModel: core.serialization.Schema<
  any,
  UpdateWorkspaceGroupUsageLimitResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const updateWorkspaceGroupUsageLimitResponseModelResponse =
  updateWorkspaceGroupUsageLimitResponseModel;
export const updateWorkspaceGroupUsageLimitResponseModelRequest =
  updateWorkspaceGroupUsageLimitResponseModel;
