import * as core from '../../core';
import {
  TranslateInputAudioChunkMessageType,
  translateInputAudioChunkMessageType,
} from './TranslateInputAudioChunkMessageType';

export interface TranslateInputAudioChunk {
  messageType: 'input_audio_chunk';
  /** Base64-encoded audio data. Recommended chunk size is around 100 ms of audio. */
  audioBase64: string;
}
/**
 * zurg schema for the TranslateInputAudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateInputAudioChunk: core.serialization.Schema<any, TranslateInputAudioChunk> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, TranslateInputAudioChunk>;
export const translateInputAudioChunkResponse = translateInputAudioChunk;
export const translateInputAudioChunkRequest = translateInputAudioChunk;
