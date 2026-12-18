import * as core from '../../core';

export const LibraryVoiceResponseCategory = {
  Generated: 'generated',
  Cloned: 'cloned',
  Premade: 'premade',
  Professional: 'professional',
  Famous: 'famous',
  HighQuality: 'high_quality',
} as const;

export type LibraryVoiceResponseCategory =
  (typeof LibraryVoiceResponseCategory)[keyof typeof LibraryVoiceResponseCategory];

export const libraryVoiceResponseCategory: core.serialization.Schema<
  any,
  LibraryVoiceResponseCategory
> = core.serialization.enum_([
  'generated',
  'cloned',
  'premade',
  'professional',
  'famous',
  'high_quality',
]);
