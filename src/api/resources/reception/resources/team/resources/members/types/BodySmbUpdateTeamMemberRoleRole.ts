import * as core from '../../../../../../../../core';

export const BodySmbUpdateTeamMemberRoleRole = {
  WorkspaceAdmin: 'workspace_admin',
  WorkspaceMember: 'workspace_member',
} as const;

export type BodySmbUpdateTeamMemberRoleRole =
  (typeof BodySmbUpdateTeamMemberRoleRole)[keyof typeof BodySmbUpdateTeamMemberRoleRole];

export const bodySmbUpdateTeamMemberRoleRole: core.serialization.Schema<
  any,
  BodySmbUpdateTeamMemberRoleRole
> = core.serialization.enum_(['workspace_admin', 'workspace_member']);
