import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationResponseRequest,
  bulkOperationResponseResponse,
} from '../../api/types/BulkOperationResponse';
import type { BulkOperationCounts } from './BulkOperationCounts';
import type { BulkOperationError } from './BulkOperationError';
import type { BulkOperationRowResponse } from './BulkOperationRowResponse';
import type { BulkOperationStatus } from './BulkOperationStatus';

export const BulkOperationResponse: core.serialization.Schema<
  BulkOperationResponse.Raw,
  ElevenLabs.BulkOperationResponse
> = bulkOperationResponseResponse;

export declare namespace BulkOperationResponse {
  export interface Raw {
    batch_id: string;
    operation: string;
    status: BulkOperationStatus.Raw;
    error?: BulkOperationError.Raw | null;
    counts: BulkOperationCounts.Raw;
    created_at_unix: number;
    updated_at_unix: number;
    completed_at_unix?: number | null;
    rows: BulkOperationRowResponse.Raw[];
  }
}
