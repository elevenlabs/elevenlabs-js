import * as core from '../../core';

export interface DeleteWorkspaceGroupMemberResponseModel {
  /** The status of the workspace group member deletion request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the DeleteWorkspaceGroupMemberResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteWorkspaceGroupMemberResponseModel: core.serialization.Schema<
  any,
  DeleteWorkspaceGroupMemberResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const deleteWorkspaceGroupMemberResponseModelResponse =
  deleteWorkspaceGroupMemberResponseModel;
export const deleteWorkspaceGroupMemberResponseModelRequest =
  deleteWorkspaceGroupMemberResponseModel;
