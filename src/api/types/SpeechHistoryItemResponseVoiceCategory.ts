import * as core from '../../core';

export const SpeechHistoryItemResponseVoiceCategory = {
  Premade: 'premade',
  Cloned: 'cloned',
  Generated: 'generated',
  Professional: 'professional',
} as const;

export type SpeechHistoryItemResponseVoiceCategory =
  (typeof SpeechHistoryItemResponseVoiceCategory)[keyof typeof SpeechHistoryItemResponseVoiceCategory];

export const speechHistoryItemResponseVoiceCategory: core.serialization.Schema<
  any,
  SpeechHistoryItemResponseVoiceCategory
> = core.serialization.enum_(['premade', 'cloned', 'generated', 'professional']);
