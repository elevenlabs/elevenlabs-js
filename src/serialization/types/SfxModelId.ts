import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sfxModelId } from '../../api/types/SfxModelId';

export const SfxModelId: core.serialization.Schema<SfxModelId.Raw, ElevenLabs.SfxModelId> =
  sfxModelId;

export declare namespace SfxModelId {
  export type Raw = 'eleven_text_to_sound_v2' | 'eleven_text_to_sound_v3';
}
