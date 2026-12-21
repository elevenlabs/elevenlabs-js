import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { resellerEmailBrandingUpdateLanguage } from '../../../../../../api/resources/reception/resources/emailBranding/types/ResellerEmailBrandingUpdateLanguage';

export const ResellerEmailBrandingUpdateLanguage: core.serialization.Schema<
  ResellerEmailBrandingUpdateLanguage.Raw,
  ElevenLabs.reception.emailBranding.ResellerEmailBrandingUpdateLanguage
> = resellerEmailBrandingUpdateLanguage;

export declare namespace ResellerEmailBrandingUpdateLanguage {
  export type Raw = 'en' | 'pt-br';
}
