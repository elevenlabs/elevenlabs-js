import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { batchFailureResponseModelStatus } from '../../api/types/BatchFailureResponseModelStatus';

export const BatchFailureResponseModelStatus: core.serialization.Schema<
  BatchFailureResponseModelStatus.Raw,
  ElevenLabs.BatchFailureResponseModelStatus
> = batchFailureResponseModelStatus;

export declare namespace BatchFailureResponseModelStatus {
  export type Raw = 'failure';
}
