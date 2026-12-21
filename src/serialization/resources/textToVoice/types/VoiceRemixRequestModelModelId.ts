import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { voiceRemixRequestModelModelId } from '../../../../api/resources/textToVoice/types/VoiceRemixRequestModelModelId';

export const VoiceRemixRequestModelModelId: core.serialization.Schema<
  VoiceRemixRequestModelModelId.Raw,
  ElevenLabs.textToVoice.VoiceRemixRequestModelModelId
> = voiceRemixRequestModelModelId;

export declare namespace VoiceRemixRequestModelModelId {
  export type Raw = 'eleven_ttv_v3' | 'eleven_ttv_v4';
}
