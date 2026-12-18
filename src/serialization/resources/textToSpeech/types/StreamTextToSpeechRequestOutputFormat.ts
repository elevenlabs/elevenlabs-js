import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { streamTextToSpeechRequestOutputFormat } from '../../../../api/resources/textToSpeech/types/StreamTextToSpeechRequestOutputFormat';

export const StreamTextToSpeechRequestOutputFormat: core.serialization.Schema<
  StreamTextToSpeechRequestOutputFormat.Raw,
  ElevenLabs.textToSpeech.StreamTextToSpeechRequestOutputFormat
> = streamTextToSpeechRequestOutputFormat;

export declare namespace StreamTextToSpeechRequestOutputFormat {
  export type Raw =
    | 'mp3_22050_32'
    | 'mp3_24000_48'
    | 'mp3_44100_32'
    | 'mp3_44100_64'
    | 'mp3_44100_96'
    | 'mp3_44100_128'
    | 'mp3_44100_192'
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_32000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000'
    | 'alaw_8000'
    | 'opus_48000_32'
    | 'opus_48000_64'
    | 'opus_48000_96'
    | 'opus_48000_128'
    | 'opus_48000_192';
}
