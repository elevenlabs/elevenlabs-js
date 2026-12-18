import {
  CreateTeamInviteRequest,
  createTeamInviteRequest,
} from '../../../../../../../../types/CreateTeamInviteRequest';

export interface CreateInvitesRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  body: CreateTeamInviteRequest;
}
