import * as core from '../../core';
import { OpenAiAudioOutputFormat, openAiAudioOutputFormat } from './OpenAiAudioOutputFormat';

export interface OpenAiAudioOutputConfigOutput {
  format?: OpenAiAudioOutputFormat;
  voice?: string;
}
/**
 * zurg schema for the OpenAiAudioOutputConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioOutputConfigOutput: core.serialization.Schema<
  any,
  OpenAiAudioOutputConfigOutput
> = core.serialization.object({
  format: core.serialization.lazy(() => openAiAudioOutputFormat).optional(),
  voice: core.serialization.string().optional(),
});
export const openAiAudioOutputConfigOutputResponse = openAiAudioOutputConfigOutput;
export const openAiAudioOutputConfigOutputRequest = openAiAudioOutputConfigOutput;
