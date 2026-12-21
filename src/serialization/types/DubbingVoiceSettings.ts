import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingVoiceSettingsRequest,
  dubbingVoiceSettingsResponse,
} from '../../api/types/DubbingVoiceSettings';

export const DubbingVoiceSettings: core.serialization.Schema<
  DubbingVoiceSettings.Raw,
  ElevenLabs.DubbingVoiceSettings
> = dubbingVoiceSettingsResponse;

export declare namespace DubbingVoiceSettings {
  export interface Raw {
    cloning_strength?: number | null;
  }
}
