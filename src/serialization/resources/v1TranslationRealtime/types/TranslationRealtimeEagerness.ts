import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { translationRealtimeEagerness } from '../../../../api/resources/v1TranslationRealtime/types/TranslationRealtimeEagerness';

export const TranslationRealtimeEagerness: core.serialization.Schema<
  TranslationRealtimeEagerness.Raw,
  ElevenLabs.translation.TranslationRealtimeEagerness
> = translationRealtimeEagerness;

export declare namespace TranslationRealtimeEagerness {
  export type Raw = 'low' | 'medium' | 'high';
}
