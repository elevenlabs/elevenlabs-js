import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioOutputConfigInputRequest,
  openAiAudioOutputConfigInputResponse,
} from '../../api/types/OpenAiAudioOutputConfigInput';
import type { OpenAiAudioOutputFormat } from './OpenAiAudioOutputFormat';

export const OpenAiAudioOutputConfigInput: core.serialization.Schema<
  OpenAiAudioOutputConfigInput.Raw,
  ElevenLabs.OpenAiAudioOutputConfigInput
> = openAiAudioOutputConfigInputResponse;

export declare namespace OpenAiAudioOutputConfigInput {
  export interface Raw {
    format?: OpenAiAudioOutputFormat.Raw | null;
    voice?: string | null;
  }
}
