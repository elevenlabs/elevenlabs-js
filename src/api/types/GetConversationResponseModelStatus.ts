import * as core from '../../core';

export const GetConversationResponseModelStatus = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type GetConversationResponseModelStatus =
  (typeof GetConversationResponseModelStatus)[keyof typeof GetConversationResponseModelStatus];

export const getConversationResponseModelStatus: core.serialization.Schema<
  any,
  GetConversationResponseModelStatus
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
