import * as core from '../../core';

export const LipsyncResponseStatus = {
  Preparing: 'preparing',
  Queued: 'queued',
  Processing: 'processing',
  Completed: 'completed',
  Failed: 'failed',
  Rejected: 'rejected',
} as const;

export type LipsyncResponseStatus =
  (typeof LipsyncResponseStatus)[keyof typeof LipsyncResponseStatus];

export const lipsyncResponseStatus: core.serialization.Schema<any, LipsyncResponseStatus> =
  core.serialization.enum_([
    'preparing',
    'queued',
    'processing',
    'completed',
    'failed',
    'rejected',
  ]);
