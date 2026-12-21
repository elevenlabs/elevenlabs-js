import * as core from '../../core';

export const EmbedVariant = {
  Tiny: 'tiny',
  Compact: 'compact',
  Full: 'full',
  Expandable: 'expandable',
} as const;

export type EmbedVariant = (typeof EmbedVariant)[keyof typeof EmbedVariant];

export const embedVariant: core.serialization.Schema<any, EmbedVariant> = core.serialization.enum_([
  'tiny',
  'compact',
  'full',
  'expandable',
]);
