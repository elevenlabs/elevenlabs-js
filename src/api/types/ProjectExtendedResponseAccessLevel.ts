import * as core from '../../core';

export const ProjectExtendedResponseAccessLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ProjectExtendedResponseAccessLevel =
  (typeof ProjectExtendedResponseAccessLevel)[keyof typeof ProjectExtendedResponseAccessLevel];

export const projectExtendedResponseAccessLevel: core.serialization.Schema<
  any,
  ProjectExtendedResponseAccessLevel
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
