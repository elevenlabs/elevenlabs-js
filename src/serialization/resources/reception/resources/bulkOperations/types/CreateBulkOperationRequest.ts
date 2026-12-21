import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createBulkOperationRequestRequest,
  createBulkOperationRequestResponse,
} from '../../../../../../api/resources/reception/resources/bulkOperations/types/CreateBulkOperationRequest';

export const CreateBulkOperationRequest: core.serialization.Schema<
  CreateBulkOperationRequest.Raw,
  ElevenLabs.reception.bulkOperations.CreateBulkOperationRequest
> = createBulkOperationRequestResponse;

export declare namespace CreateBulkOperationRequest {
  export interface Raw {
    operation: string;
    idempotency_key: string;
    rows: Record<string, unknown>[];
  }
}
