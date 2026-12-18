import * as core from '../../core';

export const TextContentPartType = {
  Text: 'text',
} as const;

export type TextContentPartType = (typeof TextContentPartType)[keyof typeof TextContentPartType];

export const textContentPartType: core.serialization.Schema<any, TextContentPartType> =
  core.serialization.stringLiteral('text');
