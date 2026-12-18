import * as core from '../../core';

export const ConversationUserTranscriptType = {
  UserTranscript: 'user_transcript',
} as const;

export type ConversationUserTranscriptType =
  (typeof ConversationUserTranscriptType)[keyof typeof ConversationUserTranscriptType];

export const conversationUserTranscriptType: core.serialization.Schema<
  any,
  ConversationUserTranscriptType
> = core.serialization.stringLiteral('user_transcript');
