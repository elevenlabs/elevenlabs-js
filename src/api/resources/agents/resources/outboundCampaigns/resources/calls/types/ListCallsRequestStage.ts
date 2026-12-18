import * as core from '../../../../../../../../core';

export const ListCallsRequestStage = {
  Queued: 'queued',
  Sent: 'sent',
  Delivered: 'delivered',
  Read: 'read',
  Replied: 'replied',
  Failed: 'failed',
} as const;

export type ListCallsRequestStage =
  (typeof ListCallsRequestStage)[keyof typeof ListCallsRequestStage];

export const listCallsRequestStage: core.serialization.Schema<any, ListCallsRequestStage> =
  core.serialization.enum_(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']);
