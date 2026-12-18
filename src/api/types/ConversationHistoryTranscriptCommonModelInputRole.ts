import * as core from '../../core';

export const ConversationHistoryTranscriptCommonModelInputRole = {
  User: 'user',
  Agent: 'agent',
} as const;

export type ConversationHistoryTranscriptCommonModelInputRole =
  (typeof ConversationHistoryTranscriptCommonModelInputRole)[keyof typeof ConversationHistoryTranscriptCommonModelInputRole];

export const conversationHistoryTranscriptCommonModelInputRole: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptCommonModelInputRole
> = core.serialization.enum_(['user', 'agent']);
