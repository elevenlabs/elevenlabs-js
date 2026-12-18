import * as core from '../../core';

export const TextNormalisationType = {
  SystemPrompt: 'system_prompt',
  Elevenlabs: 'elevenlabs',
} as const;

export type TextNormalisationType =
  (typeof TextNormalisationType)[keyof typeof TextNormalisationType];

export const textNormalisationType: core.serialization.Schema<any, TextNormalisationType> =
  core.serialization.enum_(['system_prompt', 'elevenlabs']);
