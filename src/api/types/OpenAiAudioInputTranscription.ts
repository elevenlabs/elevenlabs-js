import * as core from '../../core';

export interface OpenAiAudioInputTranscription {
  /** Language code of the conversation (e.g. en, es, pt-br), used for transcription, speech and the model's reply language. Defaults to en. */
  language?: string;
}
/**
 * zurg schema for the OpenAiAudioInputTranscription model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiAudioInputTranscription: core.serialization.Schema<
  any,
  OpenAiAudioInputTranscription
> = core.serialization.object({
  language: core.serialization.string().optional(),
});
export const openAiAudioInputTranscriptionResponse = openAiAudioInputTranscription;
export const openAiAudioInputTranscriptionRequest = openAiAudioInputTranscription;
