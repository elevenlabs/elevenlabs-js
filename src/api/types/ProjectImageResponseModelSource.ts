import * as core from '../../core';

export const ProjectImageResponseModelSource = {
  Upload: 'upload',
} as const;

export type ProjectImageResponseModelSource =
  (typeof ProjectImageResponseModelSource)[keyof typeof ProjectImageResponseModelSource];

export const projectImageResponseModelSource: core.serialization.Schema<
  any,
  ProjectImageResponseModelSource
> = core.serialization.stringLiteral('upload');
