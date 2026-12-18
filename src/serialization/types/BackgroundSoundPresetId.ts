import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { backgroundSoundPresetId } from '../../api/types/BackgroundSoundPresetId';

export const BackgroundSoundPresetId: core.serialization.Schema<
  BackgroundSoundPresetId.Raw,
  ElevenLabs.BackgroundSoundPresetId
> = backgroundSoundPresetId;

export declare namespace BackgroundSoundPresetId {
  export type Raw =
    | 'office2'
    | 'office1'
    | 'restaurant'
    | 'city'
    | 'typing'
    | 'elevator1'
    | 'elevator2'
    | 'elevator3'
    | 'elevator4';
}
