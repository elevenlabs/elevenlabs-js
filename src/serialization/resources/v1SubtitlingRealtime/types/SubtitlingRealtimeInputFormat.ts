import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { subtitlingRealtimeInputFormat } from '../../../../api/resources/v1SubtitlingRealtime/types/SubtitlingRealtimeInputFormat';

export const SubtitlingRealtimeInputFormat: core.serialization.Schema<
  SubtitlingRealtimeInputFormat.Raw,
  ElevenLabs.subtitling.SubtitlingRealtimeInputFormat
> = subtitlingRealtimeInputFormat;

export declare namespace SubtitlingRealtimeInputFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
