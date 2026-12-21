import * as core from '../../core';
import {
  SubtitlingEndOfStreamMessageType,
  subtitlingEndOfStreamMessageType,
} from './SubtitlingEndOfStreamMessageType';

export interface SubtitlingEndOfStream {
  messageType: 'end_of_stream';
}
/**
 * zurg schema for the SubtitlingEndOfStream model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingEndOfStream: core.serialization.Schema<any, SubtitlingEndOfStream> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, SubtitlingEndOfStream>;
export const subtitlingEndOfStreamResponse = subtitlingEndOfStream;
export const subtitlingEndOfStreamRequest = subtitlingEndOfStream;
