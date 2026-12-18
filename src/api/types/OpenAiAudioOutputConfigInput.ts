import * as core from '../../core';
import { OpenAiAudioOutputFormat, openAiAudioOutputFormat } from './OpenAiAudioOutputFormat';

export interface OpenAiAudioOutputConfigInput {
  format?: OpenAiAudioOutputFormat;
  voice?: string;
}
/**
 * zurg schema for the OpenAiAudioOutputConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioOutputConfigInput: core.serialization.Schema<
  any,
  OpenAiAudioOutputConfigInput
> = core.serialization.object({
  format: core.serialization.lazy(() => openAiAudioOutputFormat).optional(),
  voice: core.serialization.string().optional(),
});
export const openAiAudioOutputConfigInputResponse = openAiAudioOutputConfigInput;
export const openAiAudioOutputConfigInputRequest = openAiAudioOutputConfigInput;
