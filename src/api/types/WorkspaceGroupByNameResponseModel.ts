import * as core from '../../core';

export interface WorkspaceGroupByNameResponseModel {
  /** The name of the workspace group. */
  name: string;
  /** The ID of the workspace group. */
  id: string;
  /** The emails of the members of the workspace group. */
  membersEmails: string[];
}
/**
 * zurg schema for the WorkspaceGroupByNameResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceGroupByNameResponseModel: core.serialization.Schema<
  any,
  WorkspaceGroupByNameResponseModel
> = core.serialization.object({
  name: core.serialization.string(),
  id: core.serialization.string(),
  membersEmails: core.serialization.property(
    'members_emails',
    core.serialization.list(core.serialization.string()),
  ),
});
export const workspaceGroupByNameResponseModelResponse = workspaceGroupByNameResponseModel;
export const workspaceGroupByNameResponseModelRequest = workspaceGroupByNameResponseModel;
