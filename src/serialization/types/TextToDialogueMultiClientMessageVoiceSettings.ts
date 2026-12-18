import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueMultiClientMessageVoiceSettingsRequest,
  textToDialogueMultiClientMessageVoiceSettingsResponse,
} from '../../api/types/TextToDialogueMultiClientMessageVoiceSettings';

export const TextToDialogueMultiClientMessageVoiceSettings: core.serialization.Schema<
  TextToDialogueMultiClientMessageVoiceSettings.Raw,
  ElevenLabs.TextToDialogueMultiClientMessageVoiceSettings
> = textToDialogueMultiClientMessageVoiceSettingsResponse;

export declare namespace TextToDialogueMultiClientMessageVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity?: number | null;
    clone_strength?: number | null;
  }
}
