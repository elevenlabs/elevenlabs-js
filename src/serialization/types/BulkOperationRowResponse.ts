import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationRowResponseRequest,
  bulkOperationRowResponseResponse,
} from '../../api/types/BulkOperationRowResponse';
import type { BulkOperationError } from './BulkOperationError';
import type { BulkRowStatus } from './BulkRowStatus';

export const BulkOperationRowResponse: core.serialization.Schema<
  BulkOperationRowResponse.Raw,
  ElevenLabs.BulkOperationRowResponse
> = bulkOperationRowResponseResponse;

export declare namespace BulkOperationRowResponse {
  export interface Raw {
    row: number;
    status: BulkRowStatus.Raw;
    workspace_id?: string | null;
    error?: BulkOperationError.Raw | null;
    result?: Record<string, unknown> | null;
  }
}
