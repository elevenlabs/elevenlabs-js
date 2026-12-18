import * as core from '../../../../../../core';

export const CreateProjectsRequestSourceType = {
  Blank: 'blank',
  Book: 'book',
  Article: 'article',
  Genfm: 'genfm',
  Video: 'video',
  Screenplay: 'screenplay',
} as const;

export type CreateProjectsRequestSourceType =
  (typeof CreateProjectsRequestSourceType)[keyof typeof CreateProjectsRequestSourceType];

export const createProjectsRequestSourceType: core.serialization.Schema<
  any,
  CreateProjectsRequestSourceType
> = core.serialization.enum_(['blank', 'book', 'article', 'genfm', 'video', 'screenplay']);
