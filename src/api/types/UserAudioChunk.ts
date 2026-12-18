import * as core from '../../core';

export interface UserAudioChunk {
  /** Base64-encoded audio data from the user's microphone. */
  userAudioChunk: string;
}
/**
 * zurg schema for the UserAudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userAudioChunk: core.serialization.Schema<any, UserAudioChunk> =
  core.serialization.object({
    userAudioChunk: core.serialization.property('user_audio_chunk', core.serialization.string()),
  });
export const userAudioChunkResponse = userAudioChunk;
export const userAudioChunkRequest = userAudioChunk;
