import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sendTextVoiceSettingsRequest,
  sendTextVoiceSettingsResponse,
} from '../../api/types/SendTextVoiceSettings';

export const SendTextVoiceSettings: core.serialization.Schema<
  SendTextVoiceSettings.Raw,
  ElevenLabs.SendTextVoiceSettings
> = sendTextVoiceSettingsResponse;

export declare namespace SendTextVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    style?: number | null;
    use_speaker_boost?: boolean | null;
    speed?: number | null;
  }
}
