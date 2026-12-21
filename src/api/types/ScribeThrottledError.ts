import * as core from '../../core';
import {
  ScribeThrottledErrorMessageType,
  scribeThrottledErrorMessageType,
} from './ScribeThrottledErrorMessageType';

export interface ScribeThrottledError {
  messageType: ScribeThrottledErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeThrottledError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeThrottledError: core.serialization.Schema<any, ScribeThrottledError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeThrottledErrorMessageType),
    ),
    error: core.serialization.string(),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
  });
export const scribeThrottledErrorResponse = scribeThrottledError;
export const scribeThrottledErrorRequest = scribeThrottledError;
