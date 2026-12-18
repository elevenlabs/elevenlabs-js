import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { voiceDesignRequestModelModelId } from '../../../../api/resources/textToVoice/types/VoiceDesignRequestModelModelId';

export const VoiceDesignRequestModelModelId: core.serialization.Schema<
  VoiceDesignRequestModelModelId.Raw,
  ElevenLabs.textToVoice.VoiceDesignRequestModelModelId
> = voiceDesignRequestModelModelId;

export declare namespace VoiceDesignRequestModelModelId {
  export type Raw = 'eleven_multilingual_ttv_v2' | 'eleven_ttv_v3' | 'eleven_ttv_v4';
}
