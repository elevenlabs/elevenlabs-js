import * as core from '../../core';

export const ReceptionConversationStatus = {
  Initiated: 'initiated',
  InProgress: 'in-progress',
  Processing: 'processing',
  Done: 'done',
  Failed: 'failed',
} as const;

export type ReceptionConversationStatus =
  (typeof ReceptionConversationStatus)[keyof typeof ReceptionConversationStatus];

export const receptionConversationStatus: core.serialization.Schema<
  any,
  ReceptionConversationStatus
> = core.serialization.enum_(['initiated', 'in-progress', 'processing', 'done', 'failed']);
