import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioOutputFormatRequest,
  openAiAudioOutputFormatResponse,
} from '../../api/types/OpenAiAudioOutputFormat';
import type { OpenAiAudioFormat } from './OpenAiAudioFormat';

export const OpenAiAudioOutputFormat: core.serialization.Schema<
  OpenAiAudioOutputFormat.Raw,
  ElevenLabs.OpenAiAudioOutputFormat
> = openAiAudioOutputFormatResponse;

export declare namespace OpenAiAudioOutputFormat {
  export interface Raw {
    type?: OpenAiAudioFormat.Raw | null;
  }
}
