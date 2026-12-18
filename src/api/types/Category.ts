import * as core from '../../core';

export const Category = {
  Generated: 'generated',
  Cloned: 'cloned',
  Premade: 'premade',
  Professional: 'professional',
  Famous: 'famous',
  HighQuality: 'high_quality',
} as const;

export type Category = (typeof Category)[keyof typeof Category];

export const category: core.serialization.Schema<any, Category> = core.serialization.enum_([
  'generated',
  'cloned',
  'premade',
  'professional',
  'famous',
  'high_quality',
]);
