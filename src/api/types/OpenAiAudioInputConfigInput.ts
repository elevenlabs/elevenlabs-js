import * as core from '../../core';
import { OpenAiAudioInputFormat, openAiAudioInputFormat } from './OpenAiAudioInputFormat';
import {
  OpenAiAudioInputTranscription,
  openAiAudioInputTranscription,
} from './OpenAiAudioInputTranscription';
import { OpenAiTurnDetection, openAiTurnDetection } from './OpenAiTurnDetection';
import { AudioInputPacing, audioInputPacing } from './AudioInputPacing';

export interface OpenAiAudioInputConfigInput {
  format?: OpenAiAudioInputFormat;
  transcription?: OpenAiAudioInputTranscription;
  turnDetection?: OpenAiTurnDetection;
  /** ``BURSTY`` clients stream ahead of wall time, so decisions use the audio clock. */
  pacing?: AudioInputPacing;
}
/**
 * zurg schema for the OpenAiAudioInputConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioInputConfigInput: core.serialization.Schema<
  any,
  OpenAiAudioInputConfigInput
> = core.serialization.object({
  format: core.serialization.lazy(() => openAiAudioInputFormat).optional(),
  transcription: core.serialization.lazy(() => openAiAudioInputTranscription).optional(),
  turnDetection: core.serialization.property(
    'turn_detection',
    core.serialization.lazy(() => openAiTurnDetection).optional(),
  ),
  pacing: core.serialization.lazy(() => audioInputPacing).optional(),
});
export const openAiAudioInputConfigInputResponse = openAiAudioInputConfigInput;
export const openAiAudioInputConfigInputRequest = openAiAudioInputConfigInput;
