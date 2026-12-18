import * as core from '../../core';

export const ProjectExtendedResponseAspectRatio = {
  Sixteen9: '16:9',
  Nine16: '9:16',
  Four5: '4:5',
  One1: '1:1',
} as const;

export type ProjectExtendedResponseAspectRatio =
  (typeof ProjectExtendedResponseAspectRatio)[keyof typeof ProjectExtendedResponseAspectRatio];

export const projectExtendedResponseAspectRatio: core.serialization.Schema<
  any,
  ProjectExtendedResponseAspectRatio
> = core.serialization.enum_(['16:9', '9:16', '4:5', '1:1']);
