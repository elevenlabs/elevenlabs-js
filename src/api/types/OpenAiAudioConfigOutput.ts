import * as core from '../../core';
import {
  OpenAiAudioInputConfigOutput,
  openAiAudioInputConfigOutput,
} from './OpenAiAudioInputConfigOutput';
import {
  OpenAiAudioOutputConfigOutput,
  openAiAudioOutputConfigOutput,
} from './OpenAiAudioOutputConfigOutput';

export interface OpenAiAudioConfigOutput {
  input?: OpenAiAudioInputConfigOutput;
  output?: OpenAiAudioOutputConfigOutput;
}
/**
 * zurg schema for the OpenAiAudioConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioConfigOutput: core.serialization.Schema<any, OpenAiAudioConfigOutput> =
  core.serialization.object({
    input: core.serialization.lazy(() => openAiAudioInputConfigOutput).optional(),
    output: core.serialization.lazy(() => openAiAudioOutputConfigOutput).optional(),
  });
export const openAiAudioConfigOutputResponse = openAiAudioConfigOutput;
export const openAiAudioConfigOutputRequest = openAiAudioConfigOutput;
