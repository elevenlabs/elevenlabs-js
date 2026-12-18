import * as core from '../../../../../../../../../../core';
import {
  KnowledgeBaseSummaryBatchSuccessfulResponseModel as _KnowledgeBaseSummaryBatchSuccessfulResponseModel,
  knowledgeBaseSummaryBatchSuccessfulResponseModel,
} from '../../../../../../../../../types/KnowledgeBaseSummaryBatchSuccessfulResponseModel';
import {
  BatchFailureResponseModel as _BatchFailureResponseModel,
  batchFailureResponseModel,
} from '../../../../../../../../../types/BatchFailureResponseModel';

export type GetSummariesResponseValue =
  | GetSummariesResponseValue.Success
  | GetSummariesResponseValue.Failure;

export namespace GetSummariesResponseValue {
  export interface Success extends _KnowledgeBaseSummaryBatchSuccessfulResponseModel {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel {
    status: 'failure';
  }
}

export const getSummariesResponseValue: core.serialization.Schema<any, GetSummariesResponseValue> =
  core.serialization.union(core.serialization.discriminant('status', 'status'), {
    success: core.serialization.lazyObject(
      () =>
        knowledgeBaseSummaryBatchSuccessfulResponseModel as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    failure: core.serialization.lazyObject(
      () => batchFailureResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const getSummariesResponseValueResponse = getSummariesResponseValue;
export const getSummariesResponseValueRequest = getSummariesResponseValue;
