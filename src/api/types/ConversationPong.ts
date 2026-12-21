import * as core from '../../core';
import { ConversationPongType, conversationPongType } from './ConversationPongType';

export interface ConversationPong {
  type?: ConversationPongType;
  /** ID of the ping event this pong responds to. */
  eventId: number;
}
/**
 * zurg schema for the ConversationPong model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationPong: core.serialization.Schema<any, ConversationPong> =
  core.serialization.object({
    type: core.serialization.lazy(() => conversationPongType).optional(),
    eventId: core.serialization.property('event_id', core.serialization.number()),
  });
export const conversationPongResponse = conversationPong;
export const conversationPongRequest = conversationPong;
