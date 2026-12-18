import * as core from '../../core';

export const ProjectResponseAccessLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ProjectResponseAccessLevel =
  (typeof ProjectResponseAccessLevel)[keyof typeof ProjectResponseAccessLevel];

export const projectResponseAccessLevel: core.serialization.Schema<
  any,
  ProjectResponseAccessLevel
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
