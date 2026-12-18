import * as core from '../../../../../../../../core';

export interface AddMemberToGroupRequest {
  /** The email of the target workspace member. */
  email: string;
}
/**
 * zurg schema for the AddMemberToGroupRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addMemberToGroupRequest: core.serialization.Schema<any, AddMemberToGroupRequest> =
  core.serialization.object({
    email: core.serialization.string(),
  });
export const addMemberToGroupRequestResponse = addMemberToGroupRequest;
export const addMemberToGroupRequestRequest = addMemberToGroupRequest;
