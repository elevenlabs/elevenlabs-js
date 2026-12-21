import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioConfigInputRequest,
  openAiAudioConfigInputResponse,
} from '../../api/types/OpenAiAudioConfigInput';
import type { OpenAiAudioInputConfigInput } from './OpenAiAudioInputConfigInput';
import type { OpenAiAudioOutputConfigInput } from './OpenAiAudioOutputConfigInput';

export const OpenAiAudioConfigInput: core.serialization.Schema<
  OpenAiAudioConfigInput.Raw,
  ElevenLabs.OpenAiAudioConfigInput
> = openAiAudioConfigInputResponse;

export declare namespace OpenAiAudioConfigInput {
  export interface Raw {
    input?: OpenAiAudioInputConfigInput.Raw | null;
    output?: OpenAiAudioOutputConfigInput.Raw | null;
  }
}
