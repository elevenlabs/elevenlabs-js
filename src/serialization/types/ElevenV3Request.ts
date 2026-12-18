import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenV3RequestRequest, elevenV3RequestResponse } from '../../api/types/ElevenV3Request';
import type { ElevenV3RequestModelId } from './ElevenV3RequestModelId';
import type { ElevenV3RequestOutputFormat } from './ElevenV3RequestOutputFormat';
import type { ElevenV3VoiceSettings } from './ElevenV3VoiceSettings';
import type { PronunciationDictionaryVersionLocator } from './PronunciationDictionaryVersionLocator';
import type { WebhookTarget } from './WebhookTarget';

export const ElevenV3Request: core.serialization.Schema<
  ElevenV3Request.Raw,
  ElevenLabs.ElevenV3Request
> = elevenV3RequestResponse as unknown as core.serialization.Schema<
  ElevenV3Request.Raw,
  ElevenLabs.ElevenV3Request
>;

export declare namespace ElevenV3Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    text: string;
    voice: string;
    output_format?: ElevenV3RequestOutputFormat.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    model_id: ElevenV3RequestModelId.Raw;
    language_code?: string | null;
    voice_settings?: ElevenV3VoiceSettings.Raw | null;
  }
}
