import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationsResponseRequest,
  bulkOperationsResponseResponse,
} from '../../api/types/BulkOperationsResponse';
import type { BulkOperationSummary } from './BulkOperationSummary';

export const BulkOperationsResponse: core.serialization.Schema<
  BulkOperationsResponse.Raw,
  ElevenLabs.BulkOperationsResponse
> = bulkOperationsResponseResponse;

export declare namespace BulkOperationsResponse {
  export interface Raw {
    bulk_operations: BulkOperationSummary.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
