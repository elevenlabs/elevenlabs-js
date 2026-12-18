import * as core from '../../core';

export const NonStreamingOutputFormats = {
  Wav8000: 'wav_8000',
  Wav16000: 'wav_16000',
  Wav22050: 'wav_22050',
  Wav24000: 'wav_24000',
  Wav32000: 'wav_32000',
  Wav44100: 'wav_44100',
  Wav48000: 'wav_48000',
} as const;

export type NonStreamingOutputFormats =
  (typeof NonStreamingOutputFormats)[keyof typeof NonStreamingOutputFormats];

export const nonStreamingOutputFormats: core.serialization.Schema<any, NonStreamingOutputFormats> =
  core.serialization.enum_([
    'wav_8000',
    'wav_16000',
    'wav_22050',
    'wav_24000',
    'wav_32000',
    'wav_44100',
    'wav_48000',
  ]);
