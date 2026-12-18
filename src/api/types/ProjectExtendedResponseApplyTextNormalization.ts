import * as core from '../../core';

export const ProjectExtendedResponseApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type ProjectExtendedResponseApplyTextNormalization =
  (typeof ProjectExtendedResponseApplyTextNormalization)[keyof typeof ProjectExtendedResponseApplyTextNormalization];

export const projectExtendedResponseApplyTextNormalization: core.serialization.Schema<
  any,
  ProjectExtendedResponseApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
