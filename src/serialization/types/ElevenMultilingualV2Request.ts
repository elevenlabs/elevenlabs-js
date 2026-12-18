import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  elevenMultilingualV2RequestRequest,
  elevenMultilingualV2RequestResponse,
} from '../../api/types/ElevenMultilingualV2Request';
import type { ElevenMultilingualV2RequestModelId } from './ElevenMultilingualV2RequestModelId';
import type { ElevenMultilingualV2RequestOutputFormat } from './ElevenMultilingualV2RequestOutputFormat';
import type { PronunciationDictionaryVersionLocator } from './PronunciationDictionaryVersionLocator';
import type { TtsVoiceSettings } from './TtsVoiceSettings';
import type { WebhookTarget } from './WebhookTarget';

export const ElevenMultilingualV2Request: core.serialization.Schema<
  ElevenMultilingualV2Request.Raw,
  ElevenLabs.ElevenMultilingualV2Request
> = elevenMultilingualV2RequestResponse as unknown as core.serialization.Schema<
  ElevenMultilingualV2Request.Raw,
  ElevenLabs.ElevenMultilingualV2Request
>;

export declare namespace ElevenMultilingualV2Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    text: string;
    voice: string;
    output_format?: ElevenMultilingualV2RequestOutputFormat.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    model_id: ElevenMultilingualV2RequestModelId.Raw;
    voice_settings?: TtsVoiceSettings.Raw | null;
  }
}
