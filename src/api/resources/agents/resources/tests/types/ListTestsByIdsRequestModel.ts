import * as core from '../../../../../../core';

export interface ListTestsByIdsRequestModel {
  /** List of test IDs to fetch. No duplicates allowed. Prefer at most 1000 IDs per request. */
  testIds: string[];
}
/**
 * zurg schema for the ListTestsByIdsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listTestsByIdsRequestModel: core.serialization.Schema<
  any,
  ListTestsByIdsRequestModel
> = core.serialization.object({
  testIds: core.serialization.property(
    'test_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const listTestsByIdsRequestModelResponse = listTestsByIdsRequestModel;
export const listTestsByIdsRequestModelRequest = listTestsByIdsRequestModel;
