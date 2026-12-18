import * as core from '../../../../../../core';
import {
  UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit,
  updateWorkspaceGroupUsageLimitRequestModelUsageLimit,
} from './UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit';

export interface UpdateWorkspaceGroupUsageLimitRequestModel {
  /** Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit. */
  usageLimit: UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit;
}
/**
 * zurg schema for the UpdateWorkspaceGroupUsageLimitRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateWorkspaceGroupUsageLimitRequestModel: core.serialization.Schema<
  any,
  UpdateWorkspaceGroupUsageLimitRequestModel
> = core.serialization.object({
  usageLimit: core.serialization.property(
    'usage_limit',
    core.serialization.lazy(() => updateWorkspaceGroupUsageLimitRequestModelUsageLimit),
  ),
});
export const updateWorkspaceGroupUsageLimitRequestModelResponse =
  updateWorkspaceGroupUsageLimitRequestModel;
export const updateWorkspaceGroupUsageLimitRequestModelRequest =
  updateWorkspaceGroupUsageLimitRequestModel;
