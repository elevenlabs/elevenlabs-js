import * as core from '../../core';

export const ProjectResponseAspectRatio = {
  Sixteen9: '16:9',
  Nine16: '9:16',
  Four5: '4:5',
  One1: '1:1',
} as const;

export type ProjectResponseAspectRatio =
  (typeof ProjectResponseAspectRatio)[keyof typeof ProjectResponseAspectRatio];

export const projectResponseAspectRatio: core.serialization.Schema<
  any,
  ProjectResponseAspectRatio
> = core.serialization.enum_(['16:9', '9:16', '4:5', '1:1']);
