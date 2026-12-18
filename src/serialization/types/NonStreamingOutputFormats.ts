import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { nonStreamingOutputFormats } from '../../api/types/NonStreamingOutputFormats';

export const NonStreamingOutputFormats: core.serialization.Schema<
  NonStreamingOutputFormats.Raw,
  ElevenLabs.NonStreamingOutputFormats
> = nonStreamingOutputFormats;

export declare namespace NonStreamingOutputFormats {
  export type Raw =
    | 'wav_8000'
    | 'wav_16000'
    | 'wav_22050'
    | 'wav_24000'
    | 'wav_32000'
    | 'wav_44100'
    | 'wav_48000';
}
