import * as core from '../../core';

export const ProjectExtendedResponseFiction = {
  Fiction: 'fiction',
  NonFiction: 'non-fiction',
} as const;

export type ProjectExtendedResponseFiction =
  (typeof ProjectExtendedResponseFiction)[keyof typeof ProjectExtendedResponseFiction];

export const projectExtendedResponseFiction: core.serialization.Schema<
  any,
  ProjectExtendedResponseFiction
> = core.serialization.enum_(['fiction', 'non-fiction']);
