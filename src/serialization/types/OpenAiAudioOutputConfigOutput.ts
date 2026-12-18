import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioOutputConfigOutputRequest,
  openAiAudioOutputConfigOutputResponse,
} from '../../api/types/OpenAiAudioOutputConfigOutput';
import type { OpenAiAudioOutputFormat } from './OpenAiAudioOutputFormat';

export const OpenAiAudioOutputConfigOutput: core.serialization.Schema<
  OpenAiAudioOutputConfigOutput.Raw,
  ElevenLabs.OpenAiAudioOutputConfigOutput
> = openAiAudioOutputConfigOutputResponse;

export declare namespace OpenAiAudioOutputConfigOutput {
  export interface Raw {
    format?: OpenAiAudioOutputFormat.Raw | null;
    voice?: string | null;
  }
}
