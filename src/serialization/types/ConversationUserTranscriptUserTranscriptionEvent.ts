import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationUserTranscriptUserTranscriptionEventRequest,
  conversationUserTranscriptUserTranscriptionEventResponse,
} from '../../api/types/ConversationUserTranscriptUserTranscriptionEvent';

export const ConversationUserTranscriptUserTranscriptionEvent: core.serialization.Schema<
  ConversationUserTranscriptUserTranscriptionEvent.Raw,
  ElevenLabs.ConversationUserTranscriptUserTranscriptionEvent
> = conversationUserTranscriptUserTranscriptionEventResponse;

export declare namespace ConversationUserTranscriptUserTranscriptionEvent {
  export interface Raw {
    user_transcript: string;
    event_id: number;
  }
}
