import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenFlashV25RequestOutputFormat } from '../../api/types/ElevenFlashV25RequestOutputFormat';

export const ElevenFlashV25RequestOutputFormat: core.serialization.Schema<
  ElevenFlashV25RequestOutputFormat.Raw,
  ElevenLabs.ElevenFlashV25RequestOutputFormat
> = elevenFlashV25RequestOutputFormat;

export declare namespace ElevenFlashV25RequestOutputFormat {
  export type Raw =
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192';
}
