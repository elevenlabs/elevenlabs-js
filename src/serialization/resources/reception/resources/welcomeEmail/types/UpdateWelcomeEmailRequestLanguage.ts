import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { updateWelcomeEmailRequestLanguage } from '../../../../../../api/resources/reception/resources/welcomeEmail/types/UpdateWelcomeEmailRequestLanguage';

export const UpdateWelcomeEmailRequestLanguage: core.serialization.Schema<
  UpdateWelcomeEmailRequestLanguage.Raw,
  ElevenLabs.reception.welcomeEmail.UpdateWelcomeEmailRequestLanguage
> = updateWelcomeEmailRequestLanguage;

export declare namespace UpdateWelcomeEmailRequestLanguage {
  export type Raw = 'en' | 'pt-br';
}
