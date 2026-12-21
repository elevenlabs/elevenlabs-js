import * as core from '../../core';
import {
  ScribeRateLimitedErrorMessageType,
  scribeRateLimitedErrorMessageType,
} from './ScribeRateLimitedErrorMessageType';

export interface ScribeRateLimitedError {
  messageType: ScribeRateLimitedErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeRateLimitedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeRateLimitedError: core.serialization.Schema<any, ScribeRateLimitedError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeRateLimitedErrorMessageType),
    ),
    error: core.serialization.string(),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
  });
export const scribeRateLimitedErrorResponse = scribeRateLimitedError;
export const scribeRateLimitedErrorRequest = scribeRateLimitedError;
