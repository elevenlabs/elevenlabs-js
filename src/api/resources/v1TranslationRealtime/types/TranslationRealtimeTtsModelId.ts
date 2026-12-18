import * as core from '../../../../core';

export const TranslationRealtimeTtsModelId = {
  ElevenFlashV25: 'eleven_flash_v2_5',
  ElevenV3: 'eleven_v3',
  ElevenV4Turbo: 'eleven_v4_turbo',
} as const;

export type TranslationRealtimeTtsModelId =
  (typeof TranslationRealtimeTtsModelId)[keyof typeof TranslationRealtimeTtsModelId];

export const translationRealtimeTtsModelId: core.serialization.Schema<
  any,
  TranslationRealtimeTtsModelId
> = core.serialization.enum_(['eleven_flash_v2_5', 'eleven_v3', 'eleven_v4_turbo']);
