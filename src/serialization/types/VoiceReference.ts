import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceReferenceRequest, voiceReferenceResponse } from '../../api/types/VoiceReference';
import type { VoiceReferenceType } from './VoiceReferenceType';

export const VoiceReference: core.serialization.Schema<
  VoiceReference.Raw,
  ElevenLabs.VoiceReference
> = voiceReferenceResponse as unknown as core.serialization.Schema<
  VoiceReference.Raw,
  ElevenLabs.VoiceReference
>;

export declare namespace VoiceReference {
  export interface Raw {
    type: VoiceReferenceType.Raw;
    voice_id: string;
  }
}
