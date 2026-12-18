import * as core from '../../core';

export const GetConversationSummaryResponseModelStatus = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type GetConversationSummaryResponseModelStatus =
  (typeof GetConversationSummaryResponseModelStatus)[keyof typeof GetConversationSummaryResponseModelStatus];

export const getConversationSummaryResponseModelStatus: core.serialization.Schema<
  any,
  GetConversationSummaryResponseModelStatus
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
