import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioConfigOutputRequest,
  openAiAudioConfigOutputResponse,
} from '../../api/types/OpenAiAudioConfigOutput';
import type { OpenAiAudioInputConfigOutput } from './OpenAiAudioInputConfigOutput';
import type { OpenAiAudioOutputConfigOutput } from './OpenAiAudioOutputConfigOutput';

export const OpenAiAudioConfigOutput: core.serialization.Schema<
  OpenAiAudioConfigOutput.Raw,
  ElevenLabs.OpenAiAudioConfigOutput
> = openAiAudioConfigOutputResponse;

export declare namespace OpenAiAudioConfigOutput {
  export interface Raw {
    input?: OpenAiAudioInputConfigOutput.Raw | null;
    output?: OpenAiAudioOutputConfigOutput.Raw | null;
  }
}
