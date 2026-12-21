import * as core from '../../core';
import { ListResponseMeta, listResponseMeta } from './ListResponseMeta';
import {
  TestInvocationSummaryResponseModel,
  testInvocationSummaryResponseModel,
} from './TestInvocationSummaryResponseModel';

export interface GetTestInvocationsPageResponseModel {
  meta?: ListResponseMeta;
  results: TestInvocationSummaryResponseModel[];
  /** Cursor for the next page of results */
  nextCursor?: string;
  /** Whether there are more results available */
  hasMore: boolean;
}
/**
 * zurg schema for the GetTestInvocationsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getTestInvocationsPageResponseModel: core.serialization.Schema<
  any,
  GetTestInvocationsPageResponseModel
> = core.serialization.object({
  meta: core.serialization.lazy(() => listResponseMeta).optional(),
  results: core.serialization.list(
    core.serialization.lazy(() => testInvocationSummaryResponseModel),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getTestInvocationsPageResponseModelResponse = getTestInvocationsPageResponseModel;
export const getTestInvocationsPageResponseModelRequest = getTestInvocationsPageResponseModel;
