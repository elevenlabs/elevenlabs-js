import * as core from '../../core';

export const TeamInviteRequestRole = {
  WorkspaceAdmin: 'workspace_admin',
  WorkspaceMember: 'workspace_member',
} as const;

export type TeamInviteRequestRole =
  (typeof TeamInviteRequestRole)[keyof typeof TeamInviteRequestRole];

export const teamInviteRequestRole: core.serialization.Schema<any, TeamInviteRequestRole> =
  core.serialization.enum_(['workspace_admin', 'workspace_member']);
