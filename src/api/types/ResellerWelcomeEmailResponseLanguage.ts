import * as core from '../../core';

export const ResellerWelcomeEmailResponseLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type ResellerWelcomeEmailResponseLanguage =
  (typeof ResellerWelcomeEmailResponseLanguage)[keyof typeof ResellerWelcomeEmailResponseLanguage];

export const resellerWelcomeEmailResponseLanguage: core.serialization.Schema<
  any,
  ResellerWelcomeEmailResponseLanguage
> = core.serialization.enum_(['en', 'pt-br']);
