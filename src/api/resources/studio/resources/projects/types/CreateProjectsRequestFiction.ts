import * as core from '../../../../../../core';

export const CreateProjectsRequestFiction = {
  Fiction: 'fiction',
  NonFiction: 'non-fiction',
} as const;

export type CreateProjectsRequestFiction =
  (typeof CreateProjectsRequestFiction)[keyof typeof CreateProjectsRequestFiction];

export const createProjectsRequestFiction: core.serialization.Schema<
  any,
  CreateProjectsRequestFiction
> = core.serialization.enum_(['fiction', 'non-fiction']);
