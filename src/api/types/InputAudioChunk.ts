import * as core from '../../core';

export interface InputAudioChunk {
  messageType?: string;
  audioBase64: string;
  commit?: boolean;
  previousText?: string;
  /** A library of terms to recognize more accurately, supported by Scribe v3 Live models. Only set this on the first audio chunk, not as a query parameter. At most 10,000 terms are allowed, each at most 50 characters. */
  keytermLibrary?: string[];
}
/**
 * zurg schema for the InputAudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inputAudioChunk: core.serialization.Schema<any, InputAudioChunk> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.string().optional(),
    ),
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
    commit: core.serialization.boolean().optional(),
    previousText: core.serialization.property(
      'previous_text',
      core.serialization.string().optional(),
    ),
    keytermLibrary: core.serialization.property(
      'keyterm_library',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const inputAudioChunkResponse = inputAudioChunk;
export const inputAudioChunkRequest = inputAudioChunk;
