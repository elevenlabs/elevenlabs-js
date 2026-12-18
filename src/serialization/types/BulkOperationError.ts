import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bulkOperationErrorRequest,
  bulkOperationErrorResponse,
} from '../../api/types/BulkOperationError';

export const BulkOperationError: core.serialization.Schema<
  BulkOperationError.Raw,
  ElevenLabs.BulkOperationError
> = bulkOperationErrorResponse;

export declare namespace BulkOperationError {
  export interface Raw {
    code: string;
    message: string;
  }
}
