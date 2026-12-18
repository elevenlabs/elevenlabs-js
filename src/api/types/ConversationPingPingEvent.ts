import * as core from '../../core';

export interface ConversationPingPingEvent {
  eventId: number;
  pingMs?: number;
}
/**
 * zurg schema for the ConversationPingPingEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationPingPingEvent: core.serialization.Schema<any, ConversationPingPingEvent> =
  core.serialization.object({
    eventId: core.serialization.property('event_id', core.serialization.number()),
    pingMs: core.serialization.property('ping_ms', core.serialization.number().optional()),
  });
export const conversationPingPingEventResponse = conversationPingPingEvent;
export const conversationPingPingEventRequest = conversationPingPingEvent;
