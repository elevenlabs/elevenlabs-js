import * as core from '../../core';
import {
  DubbingEndOfStreamMessageType,
  dubbingEndOfStreamMessageType,
} from './DubbingEndOfStreamMessageType';

export interface DubbingEndOfStream {
  messageType: 'end_of_stream';
}
/**
 * zurg schema for the DubbingEndOfStream model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingEndOfStream: core.serialization.Schema<any, DubbingEndOfStream> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, DubbingEndOfStream>;
export const dubbingEndOfStreamResponse = dubbingEndOfStream;
export const dubbingEndOfStreamRequest = dubbingEndOfStream;
