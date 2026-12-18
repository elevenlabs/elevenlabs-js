import * as core from '../../core';
import {
  SubtitlingInputAudioChunkMessageType,
  subtitlingInputAudioChunkMessageType,
} from './SubtitlingInputAudioChunkMessageType';

export interface SubtitlingInputAudioChunk {
  messageType: 'input_audio_chunk';
  /** Base64-encoded audio data. Recommended chunk size is around 100 ms of audio. */
  audioBase64: string;
}
/**
 * zurg schema for the SubtitlingInputAudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingInputAudioChunk: core.serialization.Schema<any, SubtitlingInputAudioChunk> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, SubtitlingInputAudioChunk>;
export const subtitlingInputAudioChunkResponse = subtitlingInputAudioChunk;
export const subtitlingInputAudioChunkRequest = subtitlingInputAudioChunk;
