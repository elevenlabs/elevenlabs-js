import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionResellerWorkspaceTeamResponseRequest,
  receptionResellerWorkspaceTeamResponseResponse,
} from '../../api/types/ReceptionResellerWorkspaceTeamResponse';
import type { ReceptionTeamInviteResponse } from './ReceptionTeamInviteResponse';
import type { ReceptionTeamMemberResponse } from './ReceptionTeamMemberResponse';

export const ReceptionResellerWorkspaceTeamResponse: core.serialization.Schema<
  ReceptionResellerWorkspaceTeamResponse.Raw,
  ElevenLabs.ReceptionResellerWorkspaceTeamResponse
> = receptionResellerWorkspaceTeamResponseResponse;

export declare namespace ReceptionResellerWorkspaceTeamResponse {
  export interface Raw {
    members: ReceptionTeamMemberResponse.Raw[];
    invites: ReceptionTeamInviteResponse.Raw[];
    max_team_members: number;
    seats_used: number;
  }
}
