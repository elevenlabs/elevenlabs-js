import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { batchCallStatus } from '../../api/types/BatchCallStatus';

export const BatchCallStatus: core.serialization.Schema<
  BatchCallStatus.Raw,
  ElevenLabs.BatchCallStatus
> = batchCallStatus;

export declare namespace BatchCallStatus {
  export type Raw = 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
}
