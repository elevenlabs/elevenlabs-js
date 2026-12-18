import * as core from '../../../../../../core';

export const ListConversationsRequestSummaryMode = {
  Exclude: 'exclude',
  Include: 'include',
} as const;

export type ListConversationsRequestSummaryMode =
  (typeof ListConversationsRequestSummaryMode)[keyof typeof ListConversationsRequestSummaryMode];

export const listConversationsRequestSummaryMode: core.serialization.Schema<
  any,
  ListConversationsRequestSummaryMode
> = core.serialization.enum_(['exclude', 'include']);
