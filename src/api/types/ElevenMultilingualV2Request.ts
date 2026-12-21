import * as core from '../../core';
import { WebhookTarget, webhookTarget } from './WebhookTarget';
import {
  ElevenMultilingualV2RequestOutputFormat,
  elevenMultilingualV2RequestOutputFormat,
} from './ElevenMultilingualV2RequestOutputFormat';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from './PronunciationDictionaryVersionLocator';
import {
  ElevenMultilingualV2RequestModelId,
  elevenMultilingualV2RequestModelId,
} from './ElevenMultilingualV2RequestModelId';
import { TtsVoiceSettings, ttsVoiceSettings } from './TtsVoiceSettings';

/**
 * Request body for the ElevenLabs Multilingual v2 TTS model.
 */
export interface ElevenMultilingualV2Request {
  /** Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint. */
  webhook?: WebhookTarget;
  /** The text to synthesize into speech. */
  text: string;
  /** The ID of the voice to speak with. */
  voice: string;
  /** The audio encoding of the output, as `codec_sampleRateHz_bitrateKbps`. `mp3_44100_192` requires the Creator tier or above. */
  outputFormat?: ElevenMultilingualV2RequestOutputFormat;
  /** Pronunciation dictionaries to apply to the text, in order of precedence. Up to 3. */
  pronunciationDictionaryLocators?: PronunciationDictionaryVersionLocator[];
  /** The model to use for the generation. */
  modelId: 'eleven_multilingual_v2';
  /** Overrides for the voice's saved settings, applied to this generation only. */
  voiceSettings?: TtsVoiceSettings;
}
/**
 * zurg schema for the ElevenMultilingualV2Request model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const elevenMultilingualV2Request: core.serialization.Schema<
  any,
  ElevenMultilingualV2Request
> = core.serialization.object({
  webhook: core.serialization.lazy(() => webhookTarget).optional(),
  text: core.serialization.string(),
  voice: core.serialization.string(),
  outputFormat: core.serialization.property(
    'output_format',
    core.serialization.lazy(() => elevenMultilingualV2RequestOutputFormat).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(core.serialization.lazy(() => pronunciationDictionaryVersionLocator))
      .optional(),
  ),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.lazy(() => ttsVoiceSettings).optional(),
  ),
}) as unknown as core.serialization.Schema<any, ElevenMultilingualV2Request>;
export const elevenMultilingualV2RequestResponse = elevenMultilingualV2Request;
export const elevenMultilingualV2RequestRequest = elevenMultilingualV2Request;
