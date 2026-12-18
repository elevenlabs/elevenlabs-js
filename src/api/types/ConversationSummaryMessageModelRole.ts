import * as core from '../../core';

export const ConversationSummaryMessageModelRole = {
  User: 'user',
  Agent: 'agent',
} as const;

export type ConversationSummaryMessageModelRole =
  (typeof ConversationSummaryMessageModelRole)[keyof typeof ConversationSummaryMessageModelRole];

export const conversationSummaryMessageModelRole: core.serialization.Schema<
  any,
  ConversationSummaryMessageModelRole
> = core.serialization.enum_(['user', 'agent']);
