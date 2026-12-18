import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { outputFormat } from '../../api/types/OutputFormat';

export const OutputFormat: core.serialization.Schema<OutputFormat.Raw, ElevenLabs.OutputFormat> =
  outputFormat;

export declare namespace OutputFormat {
  export type Raw =
    | 'mp3_22050_32'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'ulaw_8000';
}
