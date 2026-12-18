import * as core from '../../../../../../core';

export const ListConversationsRequestExcludeStatusesItem = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type ListConversationsRequestExcludeStatusesItem =
  (typeof ListConversationsRequestExcludeStatusesItem)[keyof typeof ListConversationsRequestExcludeStatusesItem];

export const listConversationsRequestExcludeStatusesItem: core.serialization.Schema<
  any,
  ListConversationsRequestExcludeStatusesItem
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
