import * as core from '../../core';
import { SendTextVoiceSettings, sendTextVoiceSettings } from './SendTextVoiceSettings';
import { SendTextGenerationConfig, sendTextGenerationConfig } from './SendTextGenerationConfig';

export interface SendText {
  text: string;
  tryTriggerGeneration?: boolean;
  voiceSettings?: SendTextVoiceSettings;
  generationConfig?: SendTextGenerationConfig;
  flush?: boolean;
}
/**
 * zurg schema for the SendText model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendText: core.serialization.Schema<any, SendText> = core.serialization.object({
  text: core.serialization.string(),
  tryTriggerGeneration: core.serialization.property(
    'try_trigger_generation',
    core.serialization.boolean().optional(),
  ),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.lazy(() => sendTextVoiceSettings).optional(),
  ),
  generationConfig: core.serialization.property(
    'generation_config',
    core.serialization.lazy(() => sendTextGenerationConfig).optional(),
  ),
  flush: core.serialization.boolean().optional(),
});
export const sendTextResponse = sendText;
export const sendTextRequest = sendText;
