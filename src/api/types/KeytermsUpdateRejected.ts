import * as core from '../../core';
import {
  KeytermsUpdateRejectedMessageType,
  keytermsUpdateRejectedMessageType,
} from './KeytermsUpdateRejectedMessageType';
import {
  KeytermsUpdateRejectedReason,
  keytermsUpdateRejectedReason,
} from './KeytermsUpdateRejectedReason';

export interface KeytermsUpdateRejected {
  messageType?: KeytermsUpdateRejectedMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  reason: KeytermsUpdateRejectedReason;
  detail: string;
}
/**
 * zurg schema for the KeytermsUpdateRejected model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const keytermsUpdateRejected: core.serialization.Schema<any, KeytermsUpdateRejected> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => keytermsUpdateRejectedMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    reason: core.serialization.lazy(() => keytermsUpdateRejectedReason),
    detail: core.serialization.string(),
  });
export const keytermsUpdateRejectedResponse = keytermsUpdateRejected;
export const keytermsUpdateRejectedRequest = keytermsUpdateRejected;
