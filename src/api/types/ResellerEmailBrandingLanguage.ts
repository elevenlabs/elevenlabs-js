import * as core from '../../core';

export const ResellerEmailBrandingLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type ResellerEmailBrandingLanguage =
  (typeof ResellerEmailBrandingLanguage)[keyof typeof ResellerEmailBrandingLanguage];

export const resellerEmailBrandingLanguage: core.serialization.Schema<
  any,
  ResellerEmailBrandingLanguage
> = core.serialization.enum_(['en', 'pt-br']);
