import * as core from '../../../../core';

export const TranslationRealtimeSttModelId = {
  ScribeV3Live: 'scribe_v3_live',
  ScribeV3LiveMedical: 'scribe_v3_live_medical',
} as const;

export type TranslationRealtimeSttModelId =
  (typeof TranslationRealtimeSttModelId)[keyof typeof TranslationRealtimeSttModelId];

export const translationRealtimeSttModelId: core.serialization.Schema<
  any,
  TranslationRealtimeSttModelId
> = core.serialization.enum_(['scribe_v3_live', 'scribe_v3_live_medical']);
