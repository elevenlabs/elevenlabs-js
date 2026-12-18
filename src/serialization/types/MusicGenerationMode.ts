import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicGenerationMode } from '../../api/types/MusicGenerationMode';

export const MusicGenerationMode: core.serialization.Schema<
  MusicGenerationMode.Raw,
  ElevenLabs.MusicGenerationMode
> = musicGenerationMode;

export declare namespace MusicGenerationMode {
  export type Raw = 'track' | 'loop' | 'ambience' | 'video_to_music';
}
