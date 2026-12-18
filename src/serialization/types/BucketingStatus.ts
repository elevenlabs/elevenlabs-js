import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bucketingStatus } from '../../api/types/BucketingStatus';

export const BucketingStatus: core.serialization.Schema<
  BucketingStatus.Raw,
  ElevenLabs.BucketingStatus
> = bucketingStatus;

export declare namespace BucketingStatus {
  export type Raw = 'pending' | 'completed' | 'failed';
}
