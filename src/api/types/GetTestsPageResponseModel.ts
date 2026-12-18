import * as core from '../../core';
import {
  UnitTestSummaryResponseModel,
  unitTestSummaryResponseModel,
} from './UnitTestSummaryResponseModel';

export interface GetTestsPageResponseModel {
  tests: UnitTestSummaryResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetTestsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getTestsPageResponseModel: core.serialization.Schema<any, GetTestsPageResponseModel> =
  core.serialization.object({
    tests: core.serialization.list(core.serialization.lazy(() => unitTestSummaryResponseModel)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const getTestsPageResponseModelResponse = getTestsPageResponseModel;
export const getTestsPageResponseModelRequest = getTestsPageResponseModel;
