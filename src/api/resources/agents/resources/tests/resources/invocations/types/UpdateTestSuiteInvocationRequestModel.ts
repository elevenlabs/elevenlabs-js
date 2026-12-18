import * as core from '../../../../../../../../core';

export interface UpdateTestSuiteInvocationRequestModel {
  /** New name for the test invocation. Set to null to restore the generated title. */
  name?: string;
}
/**
 * zurg schema for the UpdateTestSuiteInvocationRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateTestSuiteInvocationRequestModel: core.serialization.Schema<
  any,
  UpdateTestSuiteInvocationRequestModel
> = core.serialization.object({
  name: core.serialization.string().optional(),
});
export const updateTestSuiteInvocationRequestModelResponse = updateTestSuiteInvocationRequestModel;
export const updateTestSuiteInvocationRequestModelRequest = updateTestSuiteInvocationRequestModel;
