import * as core from '../../core';

export const ProjectResponseFiction = {
  Fiction: 'fiction',
  NonFiction: 'non-fiction',
} as const;

export type ProjectResponseFiction =
  (typeof ProjectResponseFiction)[keyof typeof ProjectResponseFiction];

export const projectResponseFiction: core.serialization.Schema<any, ProjectResponseFiction> =
  core.serialization.enum_(['fiction', 'non-fiction']);
