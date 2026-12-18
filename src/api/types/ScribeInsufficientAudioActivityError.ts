import * as core from '../../core';
import {
  ScribeInsufficientAudioActivityErrorMessageType,
  scribeInsufficientAudioActivityErrorMessageType,
} from './ScribeInsufficientAudioActivityErrorMessageType';

export interface ScribeInsufficientAudioActivityError {
  messageType: ScribeInsufficientAudioActivityErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeInsufficientAudioActivityError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeInsufficientAudioActivityError: core.serialization.Schema<
  any,
  ScribeInsufficientAudioActivityError
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeInsufficientAudioActivityErrorMessageType),
  ),
  error: core.serialization.string(),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
});
export const scribeInsufficientAudioActivityErrorResponse = scribeInsufficientAudioActivityError;
export const scribeInsufficientAudioActivityErrorRequest = scribeInsufficientAudioActivityError;
