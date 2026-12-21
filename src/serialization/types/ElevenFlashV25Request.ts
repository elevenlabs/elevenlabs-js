import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  elevenFlashV25RequestRequest,
  elevenFlashV25RequestResponse,
} from '../../api/types/ElevenFlashV25Request';
import type { ElevenFlashV25RequestModelId } from './ElevenFlashV25RequestModelId';
import type { ElevenFlashV25RequestOutputFormat } from './ElevenFlashV25RequestOutputFormat';
import type { ElevenFlashV25VoiceSettings } from './ElevenFlashV25VoiceSettings';
import type { PronunciationDictionaryVersionLocator } from './PronunciationDictionaryVersionLocator';
import type { WebhookTarget } from './WebhookTarget';

export const ElevenFlashV25Request: core.serialization.Schema<
  ElevenFlashV25Request.Raw,
  ElevenLabs.ElevenFlashV25Request
> = elevenFlashV25RequestResponse as unknown as core.serialization.Schema<
  ElevenFlashV25Request.Raw,
  ElevenLabs.ElevenFlashV25Request
>;

export declare namespace ElevenFlashV25Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    text: string;
    voice: string;
    output_format?: ElevenFlashV25RequestOutputFormat.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    model_id: ElevenFlashV25RequestModelId.Raw;
    language_code?: string | null;
    voice_settings?: ElevenFlashV25VoiceSettings.Raw | null;
  }
}
