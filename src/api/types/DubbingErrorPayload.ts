import * as core from '../../core';
import {
  DubbingErrorPayloadMessageType,
  dubbingErrorPayloadMessageType,
} from './DubbingErrorPayloadMessageType';

export interface DubbingErrorPayload {
  messageType: 'error';
  error: string;
}
/**
 * zurg schema for the DubbingErrorPayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingErrorPayload: core.serialization.Schema<any, DubbingErrorPayload> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingErrorPayload>;
export const dubbingErrorPayloadResponse = dubbingErrorPayload;
export const dubbingErrorPayloadRequest = dubbingErrorPayload;
