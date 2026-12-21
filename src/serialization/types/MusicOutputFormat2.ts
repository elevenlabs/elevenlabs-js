import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicOutputFormat2 } from '../../api/types/MusicOutputFormat2';

export const MusicOutputFormat2: core.serialization.Schema<
  MusicOutputFormat2.Raw,
  ElevenLabs.MusicOutputFormat2
> = musicOutputFormat2;

export declare namespace MusicOutputFormat2 {
  export type Raw = 'auto';
}
