import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenV3RequestOutputFormat } from '../../api/types/ElevenV3RequestOutputFormat';

export const ElevenV3RequestOutputFormat: core.serialization.Schema<
  ElevenV3RequestOutputFormat.Raw,
  ElevenLabs.ElevenV3RequestOutputFormat
> = elevenV3RequestOutputFormat;

export declare namespace ElevenV3RequestOutputFormat {
  export type Raw =
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192';
}
