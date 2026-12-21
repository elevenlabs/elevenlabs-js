import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationCountsRequest,
  bulkOperationCountsResponse,
} from '../../api/types/BulkOperationCounts';

export const BulkOperationCounts: core.serialization.Schema<
  BulkOperationCounts.Raw,
  ElevenLabs.BulkOperationCounts
> = bulkOperationCountsResponse;

export declare namespace BulkOperationCounts {
  export interface Raw {
    total: number;
    succeeded: number;
    failed: number;
    pending: number;
  }
}
