import * as core from '../../../../../../core';

export const GetWelcomeEmailRequestLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type GetWelcomeEmailRequestLanguage =
  (typeof GetWelcomeEmailRequestLanguage)[keyof typeof GetWelcomeEmailRequestLanguage];

export const getWelcomeEmailRequestLanguage: core.serialization.Schema<
  any,
  GetWelcomeEmailRequestLanguage
> = core.serialization.enum_(['en', 'pt-br']);
