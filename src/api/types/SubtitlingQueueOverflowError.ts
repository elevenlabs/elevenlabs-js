import * as core from '../../core';
import {
  SubtitlingQueueOverflowErrorMessageType,
  subtitlingQueueOverflowErrorMessageType,
} from './SubtitlingQueueOverflowErrorMessageType';

export interface SubtitlingQueueOverflowError {
  messageType: 'queue_overflow';
  error: string;
}
/**
 * zurg schema for the SubtitlingQueueOverflowError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingQueueOverflowError: core.serialization.Schema<
  any,
  SubtitlingQueueOverflowError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingQueueOverflowError>;
export const subtitlingQueueOverflowErrorResponse = subtitlingQueueOverflowError;
export const subtitlingQueueOverflowErrorRequest = subtitlingQueueOverflowError;
