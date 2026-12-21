import * as core from '../../core';
import { OpenAiAudioInputFormat, openAiAudioInputFormat } from './OpenAiAudioInputFormat';
import {
  OpenAiAudioInputTranscription,
  openAiAudioInputTranscription,
} from './OpenAiAudioInputTranscription';
import { OpenAiTurnDetection, openAiTurnDetection } from './OpenAiTurnDetection';
import { AudioInputPacing, audioInputPacing } from './AudioInputPacing';

export interface OpenAiAudioInputConfigOutput {
  format?: OpenAiAudioInputFormat;
  transcription?: OpenAiAudioInputTranscription;
  turnDetection?: OpenAiTurnDetection;
  /** ``BURSTY`` clients stream ahead of wall time, so decisions use the audio clock. */
  pacing?: AudioInputPacing;
}
/**
 * zurg schema for the OpenAiAudioInputConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioInputConfigOutput: core.serialization.Schema<
  any,
  OpenAiAudioInputConfigOutput
> = core.serialization.object({
  format: core.serialization.lazy(() => openAiAudioInputFormat).optional(),
  transcription: core.serialization.lazy(() => openAiAudioInputTranscription).optional(),
  turnDetection: core.serialization.property(
    'turn_detection',
    core.serialization.lazy(() => openAiTurnDetection).optional(),
  ),
  pacing: core.serialization.lazy(() => audioInputPacing).optional(),
});
export const openAiAudioInputConfigOutputResponse = openAiAudioInputConfigOutput;
export const openAiAudioInputConfigOutputRequest = openAiAudioInputConfigOutput;
