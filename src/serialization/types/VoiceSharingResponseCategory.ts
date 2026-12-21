import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSharingResponseCategory } from '../../api/types/VoiceSharingResponseCategory';

export const VoiceSharingResponseCategory: core.serialization.Schema<
  VoiceSharingResponseCategory.Raw,
  ElevenLabs.VoiceSharingResponseCategory
> = voiceSharingResponseCategory;

export declare namespace VoiceSharingResponseCategory {
  export type Raw = 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality';
}
