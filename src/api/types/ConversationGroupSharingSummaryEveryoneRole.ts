import * as core from '../../core';

export const ConversationGroupSharingSummaryEveryoneRole = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ConversationGroupSharingSummaryEveryoneRole =
  (typeof ConversationGroupSharingSummaryEveryoneRole)[keyof typeof ConversationGroupSharingSummaryEveryoneRole];

export const conversationGroupSharingSummaryEveryoneRole: core.serialization.Schema<
  any,
  ConversationGroupSharingSummaryEveryoneRole
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
