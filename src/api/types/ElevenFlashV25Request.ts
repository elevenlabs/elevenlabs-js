import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  ElevenFlashV25RequestOutputFormat,
  elevenFlashV25RequestOutputFormat,
} from './ElevenFlashV25RequestOutputFormat';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from './PronunciationDictionaryVersionLocator';
import {
  ElevenFlashV25RequestModelId,
  elevenFlashV25RequestModelId,
} from './ElevenFlashV25RequestModelId';
import {
  ElevenFlashV25VoiceSettings,
  elevenFlashV25VoiceSettings,
} from './ElevenFlashV25VoiceSettings';

/**
 * Request body for the ElevenLabs Flash v2.5 TTS model.
 */
export interface ElevenFlashV25Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The text to synthesize into speech. */
  text: string;
  /** The ID of the voice to speak with. */
  voice: string;
  /** The audio encoding of the output, as `codec_sampleRateHz_bitrateKbps`. `mp3_44100_192` requires the Creator tier or above. */
  outputFormat?: ElevenFlashV25RequestOutputFormat;
  /** Pronunciation dictionaries to apply to the text, in order of precedence. Up to 3. */
  pronunciationDictionaryLocators?: PronunciationDictionaryVersionLocator[];
  /** The model to use for the generation. */
  modelId: 'eleven_flash_v2_5';
  /** ISO 639-1 language code to enforce on the output. Omit to detect the language from the text. */
  languageCode?: string;
  /** Overrides for the voice's saved settings, applied to this generation only. */
  voiceSettings?: ElevenFlashV25VoiceSettings;
}
/**
 * zurg schema for the ElevenFlashV25Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const elevenFlashV25Request: core.serialization.Schema<any, ElevenFlashV25Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    text: core.serialization.string(),
    voice: core.serialization.string(),
    outputFormat: core.serialization.property(
      'output_format',
      core.serialization.lazy(() => elevenFlashV25RequestOutputFormat).optional(),
    ),
    pronunciationDictionaryLocators: core.serialization.property(
      'pronunciation_dictionary_locators',
      core.serialization
        .list(core.serialization.lazy(() => pronunciationDictionaryVersionLocator))
        .optional(),
    ),
    languageCode: core.serialization.property(
      'language_code',
      core.serialization.string().optional(),
    ),
    voiceSettings: core.serialization.property(
      'voice_settings',
      core.serialization.lazy(() => elevenFlashV25VoiceSettings).optional(),
    ),
  }) as unknown as core.serialization.Schema<any, ElevenFlashV25Request>;
export const elevenFlashV25RequestResponse = elevenFlashV25Request;
export const elevenFlashV25RequestRequest = elevenFlashV25Request;
