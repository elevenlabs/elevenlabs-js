import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ttsOutputFormat } from '../../api/types/TtsOutputFormat';

export const TtsOutputFormat: core.serialization.Schema<
  TtsOutputFormat.Raw,
  ElevenLabs.TtsOutputFormat
> = ttsOutputFormat;

export declare namespace TtsOutputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
