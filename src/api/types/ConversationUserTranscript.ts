import * as core from '../../core';
import {
  ConversationUserTranscriptUserTranscriptionEvent,
  conversationUserTranscriptUserTranscriptionEvent,
} from './ConversationUserTranscriptUserTranscriptionEvent';
import {
  ConversationUserTranscriptType,
  conversationUserTranscriptType,
} from './ConversationUserTranscriptType';

export interface ConversationUserTranscript {
  userTranscriptionEvent: ConversationUserTranscriptUserTranscriptionEvent;
  type?: ConversationUserTranscriptType;
}
/**
 * zurg schema for the ConversationUserTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationUserTranscript: core.serialization.Schema<
  any,
  ConversationUserTranscript
> = core.serialization.object({
  userTranscriptionEvent: core.serialization.property(
    'user_transcription_event',
    core.serialization.lazy(() => conversationUserTranscriptUserTranscriptionEvent),
  ),
  type: core.serialization.lazy(() => conversationUserTranscriptType).optional(),
});
export const conversationUserTranscriptResponse = conversationUserTranscript;
export const conversationUserTranscriptRequest = conversationUserTranscript;
