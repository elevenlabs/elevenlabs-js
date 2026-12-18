import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiAudioInputConfigOutputRequest,
  openAiAudioInputConfigOutputResponse,
} from '../../api/types/OpenAiAudioInputConfigOutput';
import type { AudioInputPacing } from './AudioInputPacing';
import type { OpenAiAudioInputFormat } from './OpenAiAudioInputFormat';
import type { OpenAiAudioInputTranscription } from './OpenAiAudioInputTranscription';
import type { OpenAiTurnDetection } from './OpenAiTurnDetection';

export const OpenAiAudioInputConfigOutput: core.serialization.Schema<
  OpenAiAudioInputConfigOutput.Raw,
  ElevenLabs.OpenAiAudioInputConfigOutput
> = openAiAudioInputConfigOutputResponse;

export declare namespace OpenAiAudioInputConfigOutput {
  export interface Raw {
    format?: OpenAiAudioInputFormat.Raw | null;
    transcription?: OpenAiAudioInputTranscription.Raw | null;
    turn_detection?: OpenAiTurnDetection.Raw | null;
    pacing?: AudioInputPacing.Raw | null;
  }
}
