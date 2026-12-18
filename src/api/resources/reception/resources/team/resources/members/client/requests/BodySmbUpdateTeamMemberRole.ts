import {
  BodySmbUpdateTeamMemberRoleRole,
  bodySmbUpdateTeamMemberRoleRole,
} from '../../types/BodySmbUpdateTeamMemberRoleRole';

export interface BodySmbUpdateTeamMemberRole {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The member's new role. */
  role: BodySmbUpdateTeamMemberRoleRole;
}
