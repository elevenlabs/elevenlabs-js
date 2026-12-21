import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { translationRealtimeSttModelId } from '../../../../api/resources/v1TranslationRealtime/types/TranslationRealtimeSttModelId';

export const TranslationRealtimeSttModelId: core.serialization.Schema<
  TranslationRealtimeSttModelId.Raw,
  ElevenLabs.translation.TranslationRealtimeSttModelId
> = translationRealtimeSttModelId;

export declare namespace TranslationRealtimeSttModelId {
  export type Raw = 'scribe_v3_live' | 'scribe_v3_live_medical';
}
