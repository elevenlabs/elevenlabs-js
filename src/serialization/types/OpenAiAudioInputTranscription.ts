import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioInputTranscriptionRequest,
  openAiAudioInputTranscriptionResponse,
} from '../../api/types/OpenAiAudioInputTranscription';

export const OpenAiAudioInputTranscription: core.serialization.Schema<
  OpenAiAudioInputTranscription.Raw,
  ElevenLabs.OpenAiAudioInputTranscription
> = openAiAudioInputTranscriptionResponse;

export declare namespace OpenAiAudioInputTranscription {
  export interface Raw {
    language?: string | null;
  }
}
