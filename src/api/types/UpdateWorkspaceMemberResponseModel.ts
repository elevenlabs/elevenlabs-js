import * as core from '../../core';

export interface UpdateWorkspaceMemberResponseModel {
  /** The status of the workspace member update request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the UpdateWorkspaceMemberResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateWorkspaceMemberResponseModel: core.serialization.Schema<
  any,
  UpdateWorkspaceMemberResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const updateWorkspaceMemberResponseModelResponse = updateWorkspaceMemberResponseModel;
export const updateWorkspaceMemberResponseModelRequest = updateWorkspaceMemberResponseModel;
