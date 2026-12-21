import * as core from '../../core';

export const SfxModelId = {
  ElevenTextToSoundV2: 'eleven_text_to_sound_v2',
  ElevenTextToSoundV3: 'eleven_text_to_sound_v3',
} as const;

export type SfxModelId = (typeof SfxModelId)[keyof typeof SfxModelId];

export const sfxModelId: core.serialization.Schema<any, SfxModelId> = core.serialization.enum_([
  'eleven_text_to_sound_v2',
  'eleven_text_to_sound_v3',
]);
