import * as core from '../../core';
import {
  OpenAiAudioInputConfigInput,
  openAiAudioInputConfigInput,
} from './OpenAiAudioInputConfigInput';
import {
  OpenAiAudioOutputConfigInput,
  openAiAudioOutputConfigInput,
} from './OpenAiAudioOutputConfigInput';

export interface OpenAiAudioConfigInput {
  input?: OpenAiAudioInputConfigInput;
  output?: OpenAiAudioOutputConfigInput;
}
/**
 * zurg schema for the OpenAiAudioConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioConfigInput: core.serialization.Schema<any, OpenAiAudioConfigInput> =
  core.serialization.object({
    input: core.serialization.lazy(() => openAiAudioInputConfigInput).optional(),
    output: core.serialization.lazy(() => openAiAudioOutputConfigInput).optional(),
  });
export const openAiAudioConfigInputResponse = openAiAudioConfigInput;
export const openAiAudioConfigInputRequest = openAiAudioConfigInput;
