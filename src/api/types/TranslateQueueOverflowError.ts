import * as core from '../../core';
import {
  TranslateQueueOverflowErrorMessageType,
  translateQueueOverflowErrorMessageType,
} from './TranslateQueueOverflowErrorMessageType';

export interface TranslateQueueOverflowError {
  messageType: 'queue_overflow';
  error: string;
}
/**
 * zurg schema for the TranslateQueueOverflowError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateQueueOverflowError: core.serialization.Schema<
  any,
  TranslateQueueOverflowError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TranslateQueueOverflowError>;
export const translateQueueOverflowErrorResponse = translateQueueOverflowError;
export const translateQueueOverflowErrorRequest = translateQueueOverflowError;
