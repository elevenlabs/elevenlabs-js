import * as core from '../../core';

export interface DeleteWorkspaceInviteResponseModel {
  /** The status of the workspace invite deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteWorkspaceInviteResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteWorkspaceInviteResponseModel: core.serialization.Schema<
  any,
  DeleteWorkspaceInviteResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteWorkspaceInviteResponseModelResponse = deleteWorkspaceInviteResponseModel;
export const deleteWorkspaceInviteResponseModelRequest = deleteWorkspaceInviteResponseModel;
