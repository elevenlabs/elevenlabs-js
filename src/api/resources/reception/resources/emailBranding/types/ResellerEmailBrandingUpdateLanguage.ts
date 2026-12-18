import * as core from '../../../../../../core';

export const ResellerEmailBrandingUpdateLanguage = {
  En: 'en',
  PtBr: 'pt-br',
} as const;

export type ResellerEmailBrandingUpdateLanguage =
  (typeof ResellerEmailBrandingUpdateLanguage)[keyof typeof ResellerEmailBrandingUpdateLanguage];

export const resellerEmailBrandingUpdateLanguage: core.serialization.Schema<
  any,
  ResellerEmailBrandingUpdateLanguage
> = core.serialization.enum_(['en', 'pt-br']);
