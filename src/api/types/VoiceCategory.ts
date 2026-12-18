import * as core from '../../core';

export const VoiceCategory = {
  Premade: 'premade',
  Cloned: 'cloned',
  Generated: 'generated',
  Professional: 'professional',
} as const;

export type VoiceCategory = (typeof VoiceCategory)[keyof typeof VoiceCategory];

export const voiceCategory: core.serialization.Schema<any, VoiceCategory> =
  core.serialization.enum_(['premade', 'cloned', 'generated', 'professional']);
