import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sessionStartedConfigAudioFormat } from '../../api/types/SessionStartedConfigAudioFormat';

export const SessionStartedConfigAudioFormat: core.serialization.Schema<
  SessionStartedConfigAudioFormat.Raw,
  ElevenLabs.SessionStartedConfigAudioFormat
> = sessionStartedConfigAudioFormat;

export declare namespace SessionStartedConfigAudioFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
