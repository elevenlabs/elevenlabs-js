import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  ElevenV3RequestOutputFormat,
  elevenV3RequestOutputFormat,
} from './ElevenV3RequestOutputFormat';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from './PronunciationDictionaryVersionLocator';
import { ElevenV3RequestModelId, elevenV3RequestModelId } from './ElevenV3RequestModelId';
import { ElevenV3VoiceSettings, elevenV3VoiceSettings } from './ElevenV3VoiceSettings';

/**
 * Request body for the Eleven v3 TTS model.
 */
export interface ElevenV3Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The text to synthesize into speech. */
  text: string;
  /** The ID of the voice to speak with. */
  voice: string;
  /** The audio encoding of the output, as `codec_sampleRateHz_bitrateKbps`. `mp3_44100_192` requires the Creator tier or above. */
  outputFormat?: ElevenV3RequestOutputFormat;
  /** Pronunciation dictionaries to apply to the text, in order of precedence. Up to 3. */
  pronunciationDictionaryLocators?: PronunciationDictionaryVersionLocator[];
  /** The model to use for the generation. */
  modelId: 'eleven_v3';
  /** ISO 639-1 language code to enforce on the output. Omit to detect the language from the text. */
  languageCode?: string;
  /** Overrides for the voice's saved settings, applied to this generation only. */
  voiceSettings?: ElevenV3VoiceSettings;
}
/**
 * zurg schema for the ElevenV3Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const elevenV3Request: core.serialization.Schema<any, ElevenV3Request> =
  core.serialization.object({
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
    text: core.serialization.string(),
    voice: core.serialization.string(),
    outputFormat: core.serialization.property(
      'output_format',
      core.serialization.lazy(() => elevenV3RequestOutputFormat).optional(),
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
      core.serialization.lazy(() => elevenV3VoiceSettings).optional(),
    ),
  }) as unknown as core.serialization.Schema<any, ElevenV3Request>;
export const elevenV3RequestResponse = elevenV3Request;
export const elevenV3RequestRequest = elevenV3Request;
