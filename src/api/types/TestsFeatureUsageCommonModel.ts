import * as core from '../../core';

export interface TestsFeatureUsageCommonModel {
  enabled?: boolean;
  testsRanAfterLastModification?: boolean;
  testsRanInLast7Days?: boolean;
}
/**
 * zurg schema for the TestsFeatureUsageCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testsFeatureUsageCommonModel: core.serialization.Schema<
  any,
  TestsFeatureUsageCommonModel
> = core.serialization.object({
  enabled: core.serialization.boolean().optional(),
  testsRanAfterLastModification: core.serialization.property(
    'tests_ran_after_last_modification',
    core.serialization.boolean().optional(),
  ),
  testsRanInLast7Days: core.serialization.property(
    'tests_ran_in_last_7_days',
    core.serialization.boolean().optional(),
  ),
});
export const testsFeatureUsageCommonModelResponse = testsFeatureUsageCommonModel;
export const testsFeatureUsageCommonModelRequest = testsFeatureUsageCommonModel;
