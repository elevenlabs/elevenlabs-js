import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bulkOperationStatus } from '../../api/types/BulkOperationStatus';

export const BulkOperationStatus: core.serialization.Schema<
  BulkOperationStatus.Raw,
  ElevenLabs.BulkOperationStatus
> = bulkOperationStatus;

export declare namespace BulkOperationStatus {
  export type Raw = 'pending' | 'running' | 'completed' | 'completed_with_errors' | 'failed';
}
