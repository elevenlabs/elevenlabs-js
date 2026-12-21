import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languagePresetOutputRequest,
  languagePresetOutputResponse,
} from '../../api/types/LanguagePresetOutput';
import type { ConversationConfigClientOverrideOutput } from './ConversationConfigClientOverrideOutput';
import type { LanguagePresetTranslation } from './LanguagePresetTranslation';

export const LanguagePresetOutput: core.serialization.Schema<
  LanguagePresetOutput.Raw,
  ElevenLabs.LanguagePresetOutput
> = languagePresetOutputResponse;

export declare namespace LanguagePresetOutput {
  export interface Raw {
    overrides: ConversationConfigClientOverrideOutput.Raw;
    first_message_translation?: LanguagePresetTranslation.Raw | null;
    soft_timeout_translation?: LanguagePresetTranslation.Raw | null;
    noisy_environment_message_translation?: LanguagePresetTranslation.Raw | null;
  }
}
