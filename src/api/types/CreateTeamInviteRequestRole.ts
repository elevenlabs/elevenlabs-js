import * as core from '../../core';

export const CreateTeamInviteRequestRole = {
  WorkspaceAdmin: 'workspace_admin',
  WorkspaceMember: 'workspace_member',
} as const;

export type CreateTeamInviteRequestRole =
  (typeof CreateTeamInviteRequestRole)[keyof typeof CreateTeamInviteRequestRole];

export const createTeamInviteRequestRole: core.serialization.Schema<
  any,
  CreateTeamInviteRequestRole
> = core.serialization.enum_(['workspace_admin', 'workspace_member']);
