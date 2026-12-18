import * as core from '../../core';

export const BatchCallRecipientStatus = {
  Pending: 'pending',
  Dispatched: 'dispatched',
  Initiated: 'initiated',
  InProgress: 'in_progress',
  Completed: 'completed',
  Failed: 'failed',
  Cancelled: 'cancelled',
  Voicemail: 'voicemail',
} as const;

export type BatchCallRecipientStatus =
  (typeof BatchCallRecipientStatus)[keyof typeof BatchCallRecipientStatus];

export const batchCallRecipientStatus: core.serialization.Schema<any, BatchCallRecipientStatus> =
  core.serialization.enum_([
    'pending',
    'dispatched',
    'initiated',
    'in_progress',
    'completed',
    'failed',
    'cancelled',
    'voicemail',
  ]);
