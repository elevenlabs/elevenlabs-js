import * as core from '../../core';
import {
  ScribeChunkSizeExceededErrorMessageType,
  scribeChunkSizeExceededErrorMessageType,
} from './ScribeChunkSizeExceededErrorMessageType';

export interface ScribeChunkSizeExceededError {
  messageType: ScribeChunkSizeExceededErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeChunkSizeExceededError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeChunkSizeExceededError: core.serialization.Schema<
  any,
  ScribeChunkSizeExceededError
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeChunkSizeExceededErrorMessageType),
  ),
  error: core.serialization.string(),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
});
export const scribeChunkSizeExceededErrorResponse = scribeChunkSizeExceededError;
export const scribeChunkSizeExceededErrorRequest = scribeChunkSizeExceededError;
