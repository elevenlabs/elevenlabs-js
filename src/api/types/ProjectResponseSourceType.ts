import * as core from '../../core';

export const ProjectResponseSourceType = {
  Blank: 'blank',
  Book: 'book',
  Article: 'article',
  Genfm: 'genfm',
  Video: 'video',
  Screenplay: 'screenplay',
} as const;

export type ProjectResponseSourceType =
  (typeof ProjectResponseSourceType)[keyof typeof ProjectResponseSourceType];

export const projectResponseSourceType: core.serialization.Schema<any, ProjectResponseSourceType> =
  core.serialization.enum_(['blank', 'book', 'article', 'genfm', 'video', 'screenplay']);
