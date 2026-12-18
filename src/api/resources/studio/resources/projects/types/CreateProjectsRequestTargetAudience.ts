import * as core from '../../../../../../core';

export const CreateProjectsRequestTargetAudience = {
  Children: 'children',
  YoungAdult: 'young adult',
  Adult: 'adult',
  AllAges: 'all ages',
} as const;

export type CreateProjectsRequestTargetAudience =
  (typeof CreateProjectsRequestTargetAudience)[keyof typeof CreateProjectsRequestTargetAudience];

export const createProjectsRequestTargetAudience: core.serialization.Schema<
  any,
  CreateProjectsRequestTargetAudience
> = core.serialization.enum_(['children', 'young adult', 'adult', 'all ages']);
