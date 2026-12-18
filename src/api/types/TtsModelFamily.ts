import * as core from '../../core';

export const TtsModelFamily = {
  Turbo: 'turbo',
  Flash: 'flash',
  Multilingual: 'multilingual',
  V3Conversational: 'v3_conversational',
  V4: 'v4',
  V4Turbo: 'v4_turbo',
} as const;

export type TtsModelFamily = (typeof TtsModelFamily)[keyof typeof TtsModelFamily];

export const ttsModelFamily: core.serialization.Schema<any, TtsModelFamily> =
  core.serialization.enum_([
    'turbo',
    'flash',
    'multilingual',
    'v3_conversational',
    'v4',
    'v4_turbo',
  ]);
