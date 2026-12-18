import * as core from '../../core';

export const ProjectResponseTargetAudience = {
  Children: 'children',
  YoungAdult: 'young adult',
  Adult: 'adult',
  AllAges: 'all ages',
} as const;

export type ProjectResponseTargetAudience =
  (typeof ProjectResponseTargetAudience)[keyof typeof ProjectResponseTargetAudience];

export const projectResponseTargetAudience: core.serialization.Schema<
  any,
  ProjectResponseTargetAudience
> = core.serialization.enum_(['children', 'young adult', 'adult', 'all ages']);
