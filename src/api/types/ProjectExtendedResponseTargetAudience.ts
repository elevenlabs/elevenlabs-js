import * as core from '../../core';

export const ProjectExtendedResponseTargetAudience = {
  Children: 'children',
  YoungAdult: 'young adult',
  Adult: 'adult',
  AllAges: 'all ages',
} as const;

export type ProjectExtendedResponseTargetAudience =
  (typeof ProjectExtendedResponseTargetAudience)[keyof typeof ProjectExtendedResponseTargetAudience];

export const projectExtendedResponseTargetAudience: core.serialization.Schema<
  any,
  ProjectExtendedResponseTargetAudience
> = core.serialization.enum_(['children', 'young adult', 'adult', 'all ages']);
