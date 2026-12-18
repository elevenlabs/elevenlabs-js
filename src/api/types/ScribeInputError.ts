import * as core from '../../core';
import {
  ScribeInputErrorMessageType,
  scribeInputErrorMessageType,
} from './ScribeInputErrorMessageType';

export interface ScribeInputError {
  messageType: ScribeInputErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeInputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeInputError: core.serialization.Schema<any, ScribeInputError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeInputErrorMessageType),
    ),
    error: core.serialization.string(),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
  });
export const scribeInputErrorResponse = scribeInputError;
export const scribeInputErrorRequest = scribeInputError;
