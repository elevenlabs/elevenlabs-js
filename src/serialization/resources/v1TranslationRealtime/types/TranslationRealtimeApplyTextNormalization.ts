import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { translationRealtimeApplyTextNormalization } from '../../../../api/resources/v1TranslationRealtime/types/TranslationRealtimeApplyTextNormalization';

export const TranslationRealtimeApplyTextNormalization: core.serialization.Schema<
  TranslationRealtimeApplyTextNormalization.Raw,
  ElevenLabs.translation.TranslationRealtimeApplyTextNormalization
> = translationRealtimeApplyTextNormalization;

export declare namespace TranslationRealtimeApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
