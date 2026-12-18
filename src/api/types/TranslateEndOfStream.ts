import * as core from '../../core';
import {
  TranslateEndOfStreamMessageType,
  translateEndOfStreamMessageType,
} from './TranslateEndOfStreamMessageType';

export interface TranslateEndOfStream {
  messageType: 'end_of_stream';
}
/**
 * zurg schema for the TranslateEndOfStream model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateEndOfStream: core.serialization.Schema<any, TranslateEndOfStream> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, TranslateEndOfStream>;
export const translateEndOfStreamResponse = translateEndOfStream;
export const translateEndOfStreamRequest = translateEndOfStream;
