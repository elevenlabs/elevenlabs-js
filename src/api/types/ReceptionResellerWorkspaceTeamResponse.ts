import * as core from '../../core';
import {
  ReceptionTeamMemberResponse,
  receptionTeamMemberResponse,
} from './ReceptionTeamMemberResponse';
import {
  ReceptionTeamInviteResponse,
  receptionTeamInviteResponse,
} from './ReceptionTeamInviteResponse';

export interface ReceptionResellerWorkspaceTeamResponse {
  members: ReceptionTeamMemberResponse[];
  invites: ReceptionTeamInviteResponse[];
  maxTeamMembers: number;
  /** Members plus pending invites, as the invite check counts them. */
  seatsUsed: number;
}
/**
 * zurg schema for the ReceptionResellerWorkspaceTeamResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionResellerWorkspaceTeamResponse: core.serialization.Schema<
  any,
  ReceptionResellerWorkspaceTeamResponse
> = core.serialization.object({
  members: core.serialization.list(core.serialization.lazy(() => receptionTeamMemberResponse)),
  invites: core.serialization.list(core.serialization.lazy(() => receptionTeamInviteResponse)),
  maxTeamMembers: core.serialization.property('max_team_members', core.serialization.number()),
  seatsUsed: core.serialization.property('seats_used', core.serialization.number()),
});
export const receptionResellerWorkspaceTeamResponseResponse =
  receptionResellerWorkspaceTeamResponse;
export const receptionResellerWorkspaceTeamResponseRequest = receptionResellerWorkspaceTeamResponse;
