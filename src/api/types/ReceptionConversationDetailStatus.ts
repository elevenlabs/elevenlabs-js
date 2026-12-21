import * as core from '../../core';

export const ReceptionConversationDetailStatus = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type ReceptionConversationDetailStatus =
  (typeof ReceptionConversationDetailStatus)[keyof typeof ReceptionConversationDetailStatus];

export const receptionConversationDetailStatus: core.serialization.Schema<
  any,
  ReceptionConversationDetailStatus
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
