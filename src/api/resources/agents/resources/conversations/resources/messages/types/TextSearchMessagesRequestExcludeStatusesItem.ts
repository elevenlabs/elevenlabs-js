import * as core from '../../../../../../../../core';

export const TextSearchMessagesRequestExcludeStatusesItem = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type TextSearchMessagesRequestExcludeStatusesItem =
  (typeof TextSearchMessagesRequestExcludeStatusesItem)[keyof typeof TextSearchMessagesRequestExcludeStatusesItem];

export const textSearchMessagesRequestExcludeStatusesItem: core.serialization.Schema<
  any,
  TextSearchMessagesRequestExcludeStatusesItem
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
