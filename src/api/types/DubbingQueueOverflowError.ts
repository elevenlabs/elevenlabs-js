import * as core from '../../core';
import {
  DubbingQueueOverflowErrorMessageType,
  dubbingQueueOverflowErrorMessageType,
} from './DubbingQueueOverflowErrorMessageType';

export interface DubbingQueueOverflowError {
  messageType: 'queue_overflow';
  error: string;
}
/**
 * zurg schema for the DubbingQueueOverflowError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingQueueOverflowError: core.serialization.Schema<any, DubbingQueueOverflowError> =
  core.serialization.object({
    error: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingQueueOverflowError>;
export const dubbingQueueOverflowErrorResponse = dubbingQueueOverflowError;
export const dubbingQueueOverflowErrorRequest = dubbingQueueOverflowError;
