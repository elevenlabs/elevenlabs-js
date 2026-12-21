import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { getWelcomeEmailRequestLanguage } from '../../../../../../api/resources/reception/resources/welcomeEmail/types/GetWelcomeEmailRequestLanguage';

export const GetWelcomeEmailRequestLanguage: core.serialization.Schema<
  GetWelcomeEmailRequestLanguage.Raw,
  ElevenLabs.reception.welcomeEmail.GetWelcomeEmailRequestLanguage
> = getWelcomeEmailRequestLanguage;

export declare namespace GetWelcomeEmailRequestLanguage {
  export type Raw = 'en' | 'pt-br';
}
