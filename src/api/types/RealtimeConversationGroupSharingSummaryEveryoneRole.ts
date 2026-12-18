import * as core from '../../core';

export const RealtimeConversationGroupSharingSummaryEveryoneRole = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type RealtimeConversationGroupSharingSummaryEveryoneRole =
  (typeof RealtimeConversationGroupSharingSummaryEveryoneRole)[keyof typeof RealtimeConversationGroupSharingSummaryEveryoneRole];

export const realtimeConversationGroupSharingSummaryEveryoneRole: core.serialization.Schema<
  any,
  RealtimeConversationGroupSharingSummaryEveryoneRole
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
