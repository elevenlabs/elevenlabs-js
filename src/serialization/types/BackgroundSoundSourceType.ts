import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { backgroundSoundSourceType } from '../../api/types/BackgroundSoundSourceType';

export const BackgroundSoundSourceType: core.serialization.Schema<
  BackgroundSoundSourceType.Raw,
  ElevenLabs.BackgroundSoundSourceType
> = backgroundSoundSourceType;

export declare namespace BackgroundSoundSourceType {
  export type Raw = 'preset';
}
