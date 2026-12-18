import * as core from '../../core';
import { OpenAiAudioFormat, openAiAudioFormat } from './OpenAiAudioFormat';

export interface OpenAiAudioOutputFormat {
  type?: OpenAiAudioFormat;
}
/**
 * zurg schema for the OpenAiAudioOutputFormat model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioOutputFormat: core.serialization.Schema<any, OpenAiAudioOutputFormat> =
  core.serialization.object({
    type: core.serialization.lazy(() => openAiAudioFormat).optional(),
  });
export const openAiAudioOutputFormatResponse = openAiAudioOutputFormat;
export const openAiAudioOutputFormatRequest = openAiAudioOutputFormat;
