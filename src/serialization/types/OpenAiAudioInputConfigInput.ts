import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioInputConfigInputRequest,
  openAiAudioInputConfigInputResponse,
} from '../../api/types/OpenAiAudioInputConfigInput';
import type { AudioInputPacing } from './AudioInputPacing';
import type { OpenAiAudioInputFormat } from './OpenAiAudioInputFormat';
import type { OpenAiAudioInputTranscription } from './OpenAiAudioInputTranscription';
import type { OpenAiTurnDetection } from './OpenAiTurnDetection';

export const OpenAiAudioInputConfigInput: core.serialization.Schema<
  OpenAiAudioInputConfigInput.Raw,
  ElevenLabs.OpenAiAudioInputConfigInput
> = openAiAudioInputConfigInputResponse;

export declare namespace OpenAiAudioInputConfigInput {
  export interface Raw {
    format?: OpenAiAudioInputFormat.Raw | null;
    transcription?: OpenAiAudioInputTranscription.Raw | null;
    turn_detection?: OpenAiTurnDetection.Raw | null;
    pacing?: AudioInputPacing.Raw | null;
  }
}
