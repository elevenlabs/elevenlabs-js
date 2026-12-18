import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languagePresetInputRequest,
  languagePresetInputResponse,
} from '../../api/types/LanguagePresetInput';
import type { ConversationConfigClientOverrideInput } from './ConversationConfigClientOverrideInput';
import type { LanguagePresetTranslation } from './LanguagePresetTranslation';

export const LanguagePresetInput: core.serialization.Schema<
  LanguagePresetInput.Raw,
  ElevenLabs.LanguagePresetInput
> = languagePresetInputResponse;

export declare namespace LanguagePresetInput {
  export interface Raw {
    overrides: ConversationConfigClientOverrideInput.Raw;
    first_message_translation?: LanguagePresetTranslation.Raw | null;
    soft_timeout_translation?: LanguagePresetTranslation.Raw | null;
    noisy_environment_message_translation?: LanguagePresetTranslation.Raw | null;
  }
}
