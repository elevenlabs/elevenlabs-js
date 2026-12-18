import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  backgroundSoundConfigWorkflowOverrideRequest,
  backgroundSoundConfigWorkflowOverrideResponse,
} from '../../api/types/BackgroundSoundConfigWorkflowOverride';
import type { BackgroundSoundPresetId } from './BackgroundSoundPresetId';
import type { BackgroundSoundSourceType } from './BackgroundSoundSourceType';

export const BackgroundSoundConfigWorkflowOverride: core.serialization.Schema<
  BackgroundSoundConfigWorkflowOverride.Raw,
  ElevenLabs.BackgroundSoundConfigWorkflowOverride
> = backgroundSoundConfigWorkflowOverrideResponse;

export declare namespace BackgroundSoundConfigWorkflowOverride {
  export interface Raw {
    source_type?: BackgroundSoundSourceType.Raw | null;
    source_id?: BackgroundSoundPresetId.Raw | null;
    volume?: number | null;
    crossfade_loop?: boolean | null;
  }
}
