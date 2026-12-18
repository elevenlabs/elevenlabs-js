import * as core from '../../core';

export const TextOutputItemType = {
  Text: 'text',
} as const;

export type TextOutputItemType = (typeof TextOutputItemType)[keyof typeof TextOutputItemType];

export const textOutputItemType: core.serialization.Schema<any, TextOutputItemType> =
  core.serialization.stringLiteral('text');
