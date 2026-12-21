import * as core from '../../../../../../core';

export const CreateProjectsRequestApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type CreateProjectsRequestApplyTextNormalization =
  (typeof CreateProjectsRequestApplyTextNormalization)[keyof typeof CreateProjectsRequestApplyTextNormalization];

export const createProjectsRequestApplyTextNormalization: core.serialization.Schema<
  any,
  CreateProjectsRequestApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
