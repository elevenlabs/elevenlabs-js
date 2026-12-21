import * as core from '../../core';

export interface AddWorkspaceInviteResponseModel {
  /** The status of the workspace invite request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the AddWorkspaceInviteResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addWorkspaceInviteResponseModel: core.serialization.Schema<
  any,
  AddWorkspaceInviteResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const addWorkspaceInviteResponseModelResponse = addWorkspaceInviteResponseModel;
export const addWorkspaceInviteResponseModelRequest = addWorkspaceInviteResponseModel;
