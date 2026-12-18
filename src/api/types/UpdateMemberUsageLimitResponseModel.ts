import * as core from '../../core';

export interface UpdateMemberUsageLimitResponseModel {
  status: string;
}
/**
 * zurg schema for the UpdateMemberUsageLimitResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateMemberUsageLimitResponseModel: core.serialization.Schema<
  any,
  UpdateMemberUsageLimitResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const updateMemberUsageLimitResponseModelResponse = updateMemberUsageLimitResponseModel;
export const updateMemberUsageLimitResponseModelRequest = updateMemberUsageLimitResponseModel;
