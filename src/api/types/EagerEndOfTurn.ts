import * as core from '../../core';
import { EagerEndOfTurnMessageType, eagerEndOfTurnMessageType } from './EagerEndOfTurnMessageType';

export interface EagerEndOfTurn {
  messageType?: EagerEndOfTurnMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  turnProbability: number;
}
/**
 * zurg schema for the EagerEndOfTurn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const eagerEndOfTurn: core.serialization.Schema<any, EagerEndOfTurn> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => eagerEndOfTurnMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    text: core.serialization.string(),
    turnProbability: core.serialization.property('turn_probability', core.serialization.number()),
  });
export const eagerEndOfTurnResponse = eagerEndOfTurn;
export const eagerEndOfTurnRequest = eagerEndOfTurn;
