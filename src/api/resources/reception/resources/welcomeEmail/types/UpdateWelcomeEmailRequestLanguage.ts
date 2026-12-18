import * as core from '../../../../../../core';

export const UpdateWelcomeEmailRequestLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type UpdateWelcomeEmailRequestLanguage =
  (typeof UpdateWelcomeEmailRequestLanguage)[keyof typeof UpdateWelcomeEmailRequestLanguage];

export const updateWelcomeEmailRequestLanguage: core.serialization.Schema<
  any,
  UpdateWelcomeEmailRequestLanguage
> = core.serialization.enum_(['en', 'pt-br']);
