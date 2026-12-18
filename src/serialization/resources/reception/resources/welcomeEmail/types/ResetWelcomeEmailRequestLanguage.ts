import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { resetWelcomeEmailRequestLanguage } from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResetWelcomeEmailRequestLanguage';

export const ResetWelcomeEmailRequestLanguage: core.serialization.Schema<
  ResetWelcomeEmailRequestLanguage.Raw,
  ElevenLabs.reception.welcomeEmail.ResetWelcomeEmailRequestLanguage
> = resetWelcomeEmailRequestLanguage;

export declare namespace ResetWelcomeEmailRequestLanguage {
  export type Raw = 'en' | 'pt-br';
}
