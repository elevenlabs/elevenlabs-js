import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationUserTranscriptType } from '../../api/types/ConversationUserTranscriptType';

export const ConversationUserTranscriptType: core.serialization.Schema<
  ConversationUserTranscriptType.Raw,
  ElevenLabs.ConversationUserTranscriptType
> = conversationUserTranscriptType;

export declare namespace ConversationUserTranscriptType {
  export type Raw = 'user_transcript';
}
