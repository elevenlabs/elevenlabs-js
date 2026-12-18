import * as core from '../../core';

export interface GetMemberUsageLimitResponseModel {
  /** Monthly credit usage limit of the member or service account. Null when no limit is set. */
  usageLimit?: number;
}
/**
 * zurg schema for the GetMemberUsageLimitResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getMemberUsageLimitResponseModel: core.serialization.Schema<
  any,
  GetMemberUsageLimitResponseModel
> = core.serialization.object({
  usageLimit: core.serialization.property('usage_limit', core.serialization.number().optional()),
});
export const getMemberUsageLimitResponseModelResponse = getMemberUsageLimitResponseModel;
export const getMemberUsageLimitResponseModelRequest = getMemberUsageLimitResponseModel;
