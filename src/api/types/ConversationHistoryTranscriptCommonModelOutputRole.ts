import * as core from '../../core';

export const ConversationHistoryTranscriptCommonModelOutputRole = {
  User: 'user',
  Agent: 'agent',
} as const;

export type ConversationHistoryTranscriptCommonModelOutputRole =
  (typeof ConversationHistoryTranscriptCommonModelOutputRole)[keyof typeof ConversationHistoryTranscriptCommonModelOutputRole];

export const conversationHistoryTranscriptCommonModelOutputRole: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptCommonModelOutputRole
> = core.serialization.enum_(['user', 'agent']);
