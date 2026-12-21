import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenMultilingualV2RequestOutputFormat } from '../../api/types/ElevenMultilingualV2RequestOutputFormat';

export const ElevenMultilingualV2RequestOutputFormat: core.serialization.Schema<
  ElevenMultilingualV2RequestOutputFormat.Raw,
  ElevenLabs.ElevenMultilingualV2RequestOutputFormat
> = elevenMultilingualV2RequestOutputFormat;

export declare namespace ElevenMultilingualV2RequestOutputFormat {
  export type Raw =
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192';
}
