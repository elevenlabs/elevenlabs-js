import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceCategory } from '../../api/types/VoiceCategory';

export const VoiceCategory: core.serialization.Schema<VoiceCategory.Raw, ElevenLabs.VoiceCategory> =
  voiceCategory;

export declare namespace VoiceCategory {
  export type Raw = 'premade' | 'cloned' | 'generated' | 'professional';
}
