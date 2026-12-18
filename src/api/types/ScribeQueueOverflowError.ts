import * as core from '../../core';
import {
  ScribeQueueOverflowErrorMessageType,
  scribeQueueOverflowErrorMessageType,
} from './ScribeQueueOverflowErrorMessageType';

export interface ScribeQueueOverflowError {
  messageType: ScribeQueueOverflowErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeQueueOverflowError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeQueueOverflowError: core.serialization.Schema<any, ScribeQueueOverflowError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeQueueOverflowErrorMessageType),
    ),
    error: core.serialization.string(),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
  });
export const scribeQueueOverflowErrorResponse = scribeQueueOverflowError;
export const scribeQueueOverflowErrorRequest = scribeQueueOverflowError;
