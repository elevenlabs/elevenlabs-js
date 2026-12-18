import * as core from '../../core';

export const BucketingStatus = {
  Pending: 'pending',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type BucketingStatus = (typeof BucketingStatus)[keyof typeof BucketingStatus];

export const bucketingStatus: core.serialization.Schema<any, BucketingStatus> =
  core.serialization.enum_(['pending', 'completed', 'failed']);
