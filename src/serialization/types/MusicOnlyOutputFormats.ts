import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicOnlyOutputFormats } from '../../api/types/MusicOnlyOutputFormats';

export const MusicOnlyOutputFormats: core.serialization.Schema<
  MusicOnlyOutputFormats.Raw,
  ElevenLabs.MusicOnlyOutputFormats
> = musicOnlyOutputFormats;

export declare namespace MusicOnlyOutputFormats {
  export type Raw = 'mp3_48000_128' | 'mp3_48000_192' | 'mp3_48000_240' | 'mp3_48000_320';
}
