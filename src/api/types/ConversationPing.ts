import * as core from '../../core';
import { ConversationPingPingEvent, conversationPingPingEvent } from './ConversationPingPingEvent';
import { ConversationPingType, conversationPingType } from './ConversationPingType';

export interface ConversationPing {
  pingEvent: ConversationPingPingEvent;
  type?: ConversationPingType;
}
/**
 * zurg schema for the ConversationPing model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationPing: core.serialization.Schema<any, ConversationPing> =
  core.serialization.object({
    pingEvent: core.serialization.property(
      'ping_event',
      core.serialization.lazy(() => conversationPingPingEvent),
    ),
    type: core.serialization.lazy(() => conversationPingType).optional(),
  });
export const conversationPingResponse = conversationPing;
export const conversationPingRequest = conversationPing;
