import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerEmailBrandingLanguage } from '../../api/types/ResellerEmailBrandingLanguage';

export const ResellerEmailBrandingLanguage: core.serialization.Schema<
  ResellerEmailBrandingLanguage.Raw,
  ElevenLabs.ResellerEmailBrandingLanguage
> = resellerEmailBrandingLanguage;

export declare namespace ResellerEmailBrandingLanguage {
  export type Raw = 'en' | 'pt-br';
}
