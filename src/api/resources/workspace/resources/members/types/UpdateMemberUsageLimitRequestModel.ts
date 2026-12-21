import * as core from '../../../../../../core';

export interface UpdateMemberUsageLimitRequestModel {
  /** Monthly credit usage limit for the member. Set to null to remove the limit. */
  usageLimit?: number;
}
/**
 * zurg schema for the UpdateMemberUsageLimitRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateMemberUsageLimitRequestModel: core.serialization.Schema<
  any,
  UpdateMemberUsageLimitRequestModel
> = core.serialization.object({
  usageLimit: core.serialization.property('usage_limit', core.serialization.number().optional()),
});
export const updateMemberUsageLimitRequestModelResponse = updateMemberUsageLimitRequestModel;
export const updateMemberUsageLimitRequestModelRequest = updateMemberUsageLimitRequestModel;
