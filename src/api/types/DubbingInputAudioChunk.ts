import * as core from '../../core';
import {
  DubbingInputAudioChunkMessageType,
  dubbingInputAudioChunkMessageType,
} from './DubbingInputAudioChunkMessageType';

export interface DubbingInputAudioChunk {
  messageType: 'input_audio_chunk';
  audioBase64: string;
}
/**
 * zurg schema for the DubbingInputAudioChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingInputAudioChunk: core.serialization.Schema<any, DubbingInputAudioChunk> =
  core.serialization.object({
    audioBase64: core.serialization.property('audio_base_64', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, DubbingInputAudioChunk>;
export const dubbingInputAudioChunkResponse = dubbingInputAudioChunk;
export const dubbingInputAudioChunkRequest = dubbingInputAudioChunk;
