import * as core from '../../core';

export const ProjectExtendedResponseSourceType = {
  Blank: 'blank',
  Book: 'book',
  Article: 'article',
  Genfm: 'genfm',
  Video: 'video',
  Screenplay: 'screenplay',
} as const;

export type ProjectExtendedResponseSourceType =
  (typeof ProjectExtendedResponseSourceType)[keyof typeof ProjectExtendedResponseSourceType];

export const projectExtendedResponseSourceType: core.serialization.Schema<
  any,
  ProjectExtendedResponseSourceType
> = core.serialization.enum_(['blank', 'book', 'article', 'genfm', 'video', 'screenplay']);
