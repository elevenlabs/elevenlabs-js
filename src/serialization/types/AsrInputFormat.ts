import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { asrInputFormat } from '../../api/types/AsrInputFormat';

export const AsrInputFormat: core.serialization.Schema<
  AsrInputFormat.Raw,
  ElevenLabs.AsrInputFormat
> = asrInputFormat;

export declare namespace AsrInputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
