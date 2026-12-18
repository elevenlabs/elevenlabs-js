import * as core from '../../core';
import { OpenAiAudioFormat, openAiAudioFormat } from './OpenAiAudioFormat';

export interface OpenAiAudioInputFormat {
  type?: OpenAiAudioFormat;
  /** Sample rate in Hz of `audio/pcm` input. Only 24000 is supported; G.711 formats are always 8000 and ignore this field. */
  rate?: number;
}
/**
 * zurg schema for the OpenAiAudioInputFormat model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioInputFormat: core.serialization.Schema<any, OpenAiAudioInputFormat> =
  core.serialization.object({
    type: core.serialization.lazy(() => openAiAudioFormat).optional(),
    rate: core.serialization.number().optional(),
  });
export const openAiAudioInputFormatResponse = openAiAudioInputFormat;
export const openAiAudioInputFormatRequest = openAiAudioInputFormat;
