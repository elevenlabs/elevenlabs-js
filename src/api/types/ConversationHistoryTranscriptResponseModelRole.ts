import * as core from '../../core';

export const ConversationHistoryTranscriptResponseModelRole = {
  User: 'user',
  Agent: 'agent',
} as const;

export type ConversationHistoryTranscriptResponseModelRole =
  (typeof ConversationHistoryTranscriptResponseModelRole)[keyof typeof ConversationHistoryTranscriptResponseModelRole];

export const conversationHistoryTranscriptResponseModelRole: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptResponseModelRole
> = core.serialization.enum_(['user', 'agent']);
