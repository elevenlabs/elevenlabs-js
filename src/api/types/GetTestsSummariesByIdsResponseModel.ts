import * as core from '../../core';
import {
  UnitTestSummaryResponseModel,
  unitTestSummaryResponseModel,
} from './UnitTestSummaryResponseModel';

export interface GetTestsSummariesByIdsResponseModel {
  /** Dictionary mapping test IDs to their summary information */
  tests: Record<string, UnitTestSummaryResponseModel>;
}
/**
 * zurg schema for the GetTestsSummariesByIdsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getTestsSummariesByIdsResponseModel: core.serialization.Schema<
  any,
  GetTestsSummariesByIdsResponseModel
> = core.serialization.object({
  tests: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => unitTestSummaryResponseModel),
  ),
});
export const getTestsSummariesByIdsResponseModelResponse = getTestsSummariesByIdsResponseModel;
export const getTestsSummariesByIdsResponseModelRequest = getTestsSummariesByIdsResponseModel;
