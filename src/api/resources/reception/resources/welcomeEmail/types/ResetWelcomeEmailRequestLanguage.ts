import * as core from '../../../../../../core';

export const ResetWelcomeEmailRequestLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type ResetWelcomeEmailRequestLanguage =
  (typeof ResetWelcomeEmailRequestLanguage)[keyof typeof ResetWelcomeEmailRequestLanguage];

export const resetWelcomeEmailRequestLanguage: core.serialization.Schema<
  any,
  ResetWelcomeEmailRequestLanguage
> = core.serialization.enum_(['en', 'pt-br']);
