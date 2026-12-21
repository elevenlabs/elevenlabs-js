import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sendTextRequest, sendTextResponse } from '../../api/types/SendText';
import type { SendTextGenerationConfig } from './SendTextGenerationConfig';
import type { SendTextVoiceSettings } from './SendTextVoiceSettings';

export const SendText: core.serialization.Schema<SendText.Raw, ElevenLabs.SendText> =
  sendTextResponse;

export declare namespace SendText {
  export interface Raw {
    text: string;
    try_trigger_generation?: boolean | null;
    voice_settings?: SendTextVoiceSettings.Raw | null;
    generation_config?: SendTextGenerationConfig.Raw | null;
    flush?: boolean | null;
  }
}
