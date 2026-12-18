import * as core from '../../core';
import { ScribeWarningMessageType, scribeWarningMessageType } from './ScribeWarningMessageType';

export interface ScribeWarning {
  messageType?: ScribeWarningMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  warning: string;
}
/**
 * zurg schema for the ScribeWarning model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeWarning: core.serialization.Schema<any, ScribeWarning> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeWarningMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    warning: core.serialization.string(),
  });
export const scribeWarningResponse = scribeWarning;
export const scribeWarningRequest = scribeWarning;
