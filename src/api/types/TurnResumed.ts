import * as core from '../../core';
import { TurnResumedMessageType, turnResumedMessageType } from './TurnResumedMessageType';

export interface TurnResumed {
  messageType?: TurnResumedMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
}
/**
 * zurg schema for the TurnResumed model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnResumed: core.serialization.Schema<any, TurnResumed> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => turnResumedMessageType).optional(),
  ),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
  text: core.serialization.string(),
});
export const turnResumedResponse = turnResumed;
export const turnResumedRequest = turnResumed;
