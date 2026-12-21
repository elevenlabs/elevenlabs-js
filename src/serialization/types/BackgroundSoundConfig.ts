import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  backgroundSoundConfigRequest,
  backgroundSoundConfigResponse,
} from '../../api/types/BackgroundSoundConfig';
import type { BackgroundSoundPresetId } from './BackgroundSoundPresetId';
import type { BackgroundSoundSourceType } from './BackgroundSoundSourceType';

export const BackgroundSoundConfig: core.serialization.Schema<
  BackgroundSoundConfig.Raw,
  ElevenLabs.BackgroundSoundConfig
> = backgroundSoundConfigResponse;

export declare namespace BackgroundSoundConfig {
  export interface Raw {
    source_type?: BackgroundSoundSourceType.Raw | null;
    source_id?: BackgroundSoundPresetId.Raw | null;
    volume?: number | null;
    crossfade_loop?: boolean | null;
  }
}
