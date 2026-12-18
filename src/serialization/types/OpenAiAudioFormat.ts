import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiAudioFormat } from '../../api/types/OpenAiAudioFormat';

export const OpenAiAudioFormat: core.serialization.Schema<
  OpenAiAudioFormat.Raw,
  ElevenLabs.OpenAiAudioFormat
> = openAiAudioFormat;

export declare namespace OpenAiAudioFormat {
  export type Raw = 'audio/pcm' | 'audio/pcmu';
}
