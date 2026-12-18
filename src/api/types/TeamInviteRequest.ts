import * as core from '../../core';
import { TeamInviteRequestRole, teamInviteRequestRole } from './TeamInviteRequestRole';

export interface TeamInviteRequest {
  /** The email address to invite. */
  email: string;
  /** The role the invitee joins with: 'workspace_admin' or 'workspace_member'. */
  role?: TeamInviteRequestRole;
}
/**
 * zurg schema for the TeamInviteRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const teamInviteRequest: core.serialization.Schema<any, TeamInviteRequest> =
  core.serialization.object({
    email: core.serialization.string(),
    role: core.serialization.lazy(() => teamInviteRequestRole).optional(),
  });
export const teamInviteRequestResponse = teamInviteRequest;
export const teamInviteRequestRequest = teamInviteRequest;
