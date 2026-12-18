import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceReferenceType } from '../../api/types/VoiceReferenceType';

export const VoiceReferenceType: core.serialization.Schema<
  VoiceReferenceType.Raw,
  ElevenLabs.VoiceReferenceType
> = voiceReferenceType;

export declare namespace VoiceReferenceType {
  export type Raw = 'voice';
}
