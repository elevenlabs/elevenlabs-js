import * as core from '../../core';
import {
  ScribeResourceExhaustedErrorMessageType,
  scribeResourceExhaustedErrorMessageType,
} from './ScribeResourceExhaustedErrorMessageType';

export interface ScribeResourceExhaustedError {
  messageType: ScribeResourceExhaustedErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeResourceExhaustedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeResourceExhaustedError: core.serialization.Schema<
  any,
  ScribeResourceExhaustedError
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeResourceExhaustedErrorMessageType),
  ),
  error: core.serialization.string(),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
});
export const scribeResourceExhaustedErrorResponse = scribeResourceExhaustedError;
export const scribeResourceExhaustedErrorRequest = scribeResourceExhaustedError;
