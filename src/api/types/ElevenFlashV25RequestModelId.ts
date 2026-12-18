import * as core from '../../core';

export const ElevenFlashV25RequestModelId = {
  ElevenFlashV25: 'eleven_flash_v2_5',
} as const;

export type ElevenFlashV25RequestModelId =
  (typeof ElevenFlashV25RequestModelId)[keyof typeof ElevenFlashV25RequestModelId];

export const elevenFlashV25RequestModelId: core.serialization.Schema<
  any,
  ElevenFlashV25RequestModelId
> = core.serialization.stringLiteral('eleven_flash_v2_5');
