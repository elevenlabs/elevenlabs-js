import * as core from '../../../../../../core';
import { UsageLimit2, usageLimit2 } from './UsageLimit2';

/**
 * Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit.
 */
export type UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit = number | UsageLimit2;

export const updateWorkspaceGroupUsageLimitRequestModelUsageLimit: core.serialization.Schema<
  any,
  UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => usageLimit2),
]);
export const updateWorkspaceGroupUsageLimitRequestModelUsageLimitResponse =
  updateWorkspaceGroupUsageLimitRequestModelUsageLimit;
export const updateWorkspaceGroupUsageLimitRequestModelUsageLimitRequest =
  updateWorkspaceGroupUsageLimitRequestModelUsageLimit;
