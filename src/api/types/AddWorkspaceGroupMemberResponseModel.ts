import * as core from '../../core';

export interface AddWorkspaceGroupMemberResponseModel {
  /** The status of the workspace group member addition request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the AddWorkspaceGroupMemberResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addWorkspaceGroupMemberResponseModel: core.serialization.Schema<
  any,
  AddWorkspaceGroupMemberResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const addWorkspaceGroupMemberResponseModelResponse = addWorkspaceGroupMemberResponseModel;
export const addWorkspaceGroupMemberResponseModelRequest = addWorkspaceGroupMemberResponseModel;
