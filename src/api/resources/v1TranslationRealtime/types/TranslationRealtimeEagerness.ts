import * as core from '../../../../core';

export const TranslationRealtimeEagerness = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type TranslationRealtimeEagerness =
  (typeof TranslationRealtimeEagerness)[keyof typeof TranslationRealtimeEagerness];

export const translationRealtimeEagerness: core.serialization.Schema<
  any,
  TranslationRealtimeEagerness
> = core.serialization.enum_(['low', 'medium', 'high']);
