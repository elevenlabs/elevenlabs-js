import * as core from '../../../../core';

export const VoiceRemixRequestModelModelId = {
  ElevenTtvV3: 'eleven_ttv_v3',
  ElevenTtvV4: 'eleven_ttv_v4',
} as const;

export type VoiceRemixRequestModelModelId =
  (typeof VoiceRemixRequestModelModelId)[keyof typeof VoiceRemixRequestModelModelId];

export const voiceRemixRequestModelModelId: core.serialization.Schema<
  any,
  VoiceRemixRequestModelModelId
> = core.serialization.enum_(['eleven_ttv_v3', 'eleven_ttv_v4']);
