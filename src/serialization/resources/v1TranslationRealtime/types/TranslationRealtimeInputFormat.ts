import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { translationRealtimeInputFormat } from '../../../../api/resources/v1TranslationRealtime/types/TranslationRealtimeInputFormat';

export const TranslationRealtimeInputFormat: core.serialization.Schema<
  TranslationRealtimeInputFormat.Raw,
  ElevenLabs.translation.TranslationRealtimeInputFormat
> = translationRealtimeInputFormat;

export declare namespace TranslationRealtimeInputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
