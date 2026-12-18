import * as core from '../../../../core';

export const VoiceDesignRequestModelModelId = {
  ElevenMultilingualTtvV2: 'eleven_multilingual_ttv_v2',
  ElevenTtvV3: 'eleven_ttv_v3',
  ElevenTtvV4: 'eleven_ttv_v4',
} as const;

export type VoiceDesignRequestModelModelId =
  (typeof VoiceDesignRequestModelModelId)[keyof typeof VoiceDesignRequestModelModelId];

export const voiceDesignRequestModelModelId: core.serialization.Schema<
  any,
  VoiceDesignRequestModelModelId
> = core.serialization.enum_(['eleven_multilingual_ttv_v2', 'eleven_ttv_v3', 'eleven_ttv_v4']);
