import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationSummaryRequest,
  bulkOperationSummaryResponse,
} from '../../api/types/BulkOperationSummary';
import type { BulkOperationCounts } from './BulkOperationCounts';
import type { BulkOperationError } from './BulkOperationError';
import type { BulkOperationStatus } from './BulkOperationStatus';

export const BulkOperationSummary: core.serialization.Schema<
  BulkOperationSummary.Raw,
  ElevenLabs.BulkOperationSummary
> = bulkOperationSummaryResponse;

export declare namespace BulkOperationSummary {
  export interface Raw {
    batch_id: string;
    operation: string;
    status: BulkOperationStatus.Raw;
    error?: BulkOperationError.Raw | null;
    counts: BulkOperationCounts.Raw;
    created_at_unix: number;
    updated_at_unix: number;
    completed_at_unix?: number | null;
  }
}
