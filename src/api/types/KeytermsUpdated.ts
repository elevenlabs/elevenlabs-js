import * as core from '../../core';
import {
  KeytermsUpdatedMessageType,
  keytermsUpdatedMessageType,
} from './KeytermsUpdatedMessageType';

export interface KeytermsUpdated {
  messageType?: KeytermsUpdatedMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  keytermCount: number;
}
/**
 * zurg schema for the KeytermsUpdated model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const keytermsUpdated: core.serialization.Schema<any, KeytermsUpdated> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => keytermsUpdatedMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    keytermCount: core.serialization.property('keyterm_count', core.serialization.number()),
  });
export const keytermsUpdatedResponse = keytermsUpdated;
export const keytermsUpdatedRequest = keytermsUpdated;
