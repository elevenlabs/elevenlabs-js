import * as core from '../../core';

export const PlatformCategory = {
  Voice: 'voice',
  Silence: 'silence',
  Burst: 'burst',
  Asr: 'asr',
  TextMessage: 'text_message',
  Reception: 'reception',
  V3Addon: 'v3_addon',
  V4Addon: 'v4_addon',
  RagAddon: 'rag_addon',
  Other: 'other',
} as const;

export type PlatformCategory = (typeof PlatformCategory)[keyof typeof PlatformCategory];

export const platformCategory: core.serialization.Schema<any, PlatformCategory> =
  core.serialization.enum_([
    'voice',
    'silence',
    'burst',
    'asr',
    'text_message',
    'reception',
    'v3_addon',
    'v4_addon',
    'rag_addon',
    'other',
  ]);
