import * as core from '../../core';

export const VoiceSharingResponseCategory = {
  Generated: 'generated',
  Cloned: 'cloned',
  Premade: 'premade',
  Professional: 'professional',
  Famous: 'famous',
  HighQuality: 'high_quality',
} as const;

export type VoiceSharingResponseCategory =
  (typeof VoiceSharingResponseCategory)[keyof typeof VoiceSharingResponseCategory];

export const voiceSharingResponseCategory: core.serialization.Schema<
  any,
  VoiceSharingResponseCategory
> = core.serialization.enum_([
  'generated',
  'cloned',
  'premade',
  'professional',
  'famous',
  'high_quality',
]);
