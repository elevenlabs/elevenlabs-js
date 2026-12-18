import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationUserTranscriptRequest,
  conversationUserTranscriptResponse,
} from '../../api/types/ConversationUserTranscript';
import type { ConversationUserTranscriptType } from './ConversationUserTranscriptType';
import type { ConversationUserTranscriptUserTranscriptionEvent } from './ConversationUserTranscriptUserTranscriptionEvent';

export const ConversationUserTranscript: core.serialization.Schema<
  ConversationUserTranscript.Raw,
  ElevenLabs.ConversationUserTranscript
> = conversationUserTranscriptResponse;

export declare namespace ConversationUserTranscript {
  export interface Raw {
    user_transcription_event: ConversationUserTranscriptUserTranscriptionEvent.Raw;
    type?: ConversationUserTranscriptType.Raw | null;
  }
}
