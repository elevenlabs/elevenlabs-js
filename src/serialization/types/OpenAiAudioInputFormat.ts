import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioInputFormatRequest,
  openAiAudioInputFormatResponse,
} from '../../api/types/OpenAiAudioInputFormat';
import type { OpenAiAudioFormat } from './OpenAiAudioFormat';

export const OpenAiAudioInputFormat: core.serialization.Schema<
  OpenAiAudioInputFormat.Raw,
  ElevenLabs.OpenAiAudioInputFormat
> = openAiAudioInputFormatResponse;

export declare namespace OpenAiAudioInputFormat {
  export interface Raw {
    type?: OpenAiAudioFormat.Raw | null;
    rate?: number | null;
  }
}
