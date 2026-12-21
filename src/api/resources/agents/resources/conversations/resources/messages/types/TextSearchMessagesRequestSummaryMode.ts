import * as core from '../../../../../../../../core';

export const TextSearchMessagesRequestSummaryMode = {
  Exclude: 'exclude',
  Include: 'include',
} as const;

export type TextSearchMessagesRequestSummaryMode =
  (typeof TextSearchMessagesRequestSummaryMode)[keyof typeof TextSearchMessagesRequestSummaryMode];

export const textSearchMessagesRequestSummaryMode: core.serialization.Schema<
  any,
  TextSearchMessagesRequestSummaryMode
> = core.serialization.enum_(['exclude', 'include']);
