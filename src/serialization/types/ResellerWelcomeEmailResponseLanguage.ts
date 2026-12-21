import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeEmailResponseLanguage } from '../../api/types/ResellerWelcomeEmailResponseLanguage';

export const ResellerWelcomeEmailResponseLanguage: core.serialization.Schema<
  ResellerWelcomeEmailResponseLanguage.Raw,
  ElevenLabs.ResellerWelcomeEmailResponseLanguage
> = resellerWelcomeEmailResponseLanguage;

export declare namespace ResellerWelcomeEmailResponseLanguage {
  export type Raw = 'en' | 'pt-br';
}
