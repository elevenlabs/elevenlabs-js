import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { dubbingLiveOutputFormat } from '../../../../api/resources/v1DubbingLive/types/DubbingLiveOutputFormat';

export const DubbingLiveOutputFormat: core.serialization.Schema<
  DubbingLiveOutputFormat.Raw,
  ElevenLabs.dubbing.DubbingLiveOutputFormat
> = dubbingLiveOutputFormat;

export declare namespace DubbingLiveOutputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
