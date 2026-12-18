import * as core from '../../../../../../../../core';
import {
  KnowledgeBaseBulkDeleteSuccessfulResponseModel as _KnowledgeBaseBulkDeleteSuccessfulResponseModel,
  knowledgeBaseBulkDeleteSuccessfulResponseModel,
} from '../../../../../../../types/KnowledgeBaseBulkDeleteSuccessfulResponseModel';
import {
  BatchFailureResponseModel as _BatchFailureResponseModel,
  batchFailureResponseModel,
} from '../../../../../../../types/BatchFailureResponseModel';

export type BulkDeleteDocumentsResponseValue =
  | BulkDeleteDocumentsResponseValue.Success
  | BulkDeleteDocumentsResponseValue.Failure;

export namespace BulkDeleteDocumentsResponseValue {
  export interface Success extends _KnowledgeBaseBulkDeleteSuccessfulResponseModel {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel {
    status: 'failure';
  }
}

export const bulkDeleteDocumentsResponseValue: core.serialization.Schema<
  any,
  BulkDeleteDocumentsResponseValue
> = core.serialization.union(core.serialization.discriminant('status', 'status'), {
  success: core.serialization.lazyObject(
    () =>
      knowledgeBaseBulkDeleteSuccessfulResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  failure: core.serialization.lazyObject(
    () => batchFailureResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const bulkDeleteDocumentsResponseValueResponse = bulkDeleteDocumentsResponseValue;
export const bulkDeleteDocumentsResponseValueRequest = bulkDeleteDocumentsResponseValue;
