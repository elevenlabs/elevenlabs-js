import * as core from '../../core';

export const ConversationSummaryResponseModelStatus = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type ConversationSummaryResponseModelStatus =
  (typeof ConversationSummaryResponseModelStatus)[keyof typeof ConversationSummaryResponseModelStatus];

export const conversationSummaryResponseModelStatus: core.serialization.Schema<
  any,
  ConversationSummaryResponseModelStatus
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
