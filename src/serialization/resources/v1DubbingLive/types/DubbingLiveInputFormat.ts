import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { dubbingLiveInputFormat } from '../../../../api/resources/v1DubbingLive/types/DubbingLiveInputFormat';

export const DubbingLiveInputFormat: core.serialization.Schema<
  DubbingLiveInputFormat.Raw,
  ElevenLabs.dubbing.DubbingLiveInputFormat
> = dubbingLiveInputFormat;

export declare namespace DubbingLiveInputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
