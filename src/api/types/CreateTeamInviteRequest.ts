import * as core from '../../core';
import {
  CreateTeamInviteRequestRole,
  createTeamInviteRequestRole,
} from './CreateTeamInviteRequestRole';

export interface CreateTeamInviteRequest {
  /** The email address to invite. */
  email: string;
  /** The role the invitee joins with: 'workspace_admin' or 'workspace_member'. */
  role?: CreateTeamInviteRequestRole;
}
/**
 * zurg schema for the CreateTeamInviteRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTeamInviteRequest: core.serialization.Schema<any, CreateTeamInviteRequest> =
  core.serialization.object({
    email: core.serialization.string(),
    role: core.serialization.lazy(() => createTeamInviteRequestRole).optional(),
  });
export const createTeamInviteRequestResponse = createTeamInviteRequest;
export const createTeamInviteRequestRequest = createTeamInviteRequest;
