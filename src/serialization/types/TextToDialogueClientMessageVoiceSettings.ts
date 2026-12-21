import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueClientMessageVoiceSettingsRequest,
  textToDialogueClientMessageVoiceSettingsResponse,
} from '../../api/types/TextToDialogueClientMessageVoiceSettings';

export const TextToDialogueClientMessageVoiceSettings: core.serialization.Schema<
  TextToDialogueClientMessageVoiceSettings.Raw,
  ElevenLabs.TextToDialogueClientMessageVoiceSettings
> = textToDialogueClientMessageVoiceSettingsResponse;

export declare namespace TextToDialogueClientMessageVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity?: number | null;
    clone_strength?: number | null;
  }
}
