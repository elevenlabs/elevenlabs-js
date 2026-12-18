import * as core from '../../core';

export interface ConversationUserTranscriptUserTranscriptionEvent {
  userTranscript: string;
  eventId: number;
}
/**
 * zurg schema for the ConversationUserTranscriptUserTranscriptionEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationUserTranscriptUserTranscriptionEvent: core.serialization.Schema<
  any,
  ConversationUserTranscriptUserTranscriptionEvent
> = core.serialization.object({
  userTranscript: core.serialization.property('user_transcript', core.serialization.string()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const conversationUserTranscriptUserTranscriptionEventResponse =
  conversationUserTranscriptUserTranscriptionEvent;
export const conversationUserTranscriptUserTranscriptionEventRequest =
  conversationUserTranscriptUserTranscriptionEvent;
