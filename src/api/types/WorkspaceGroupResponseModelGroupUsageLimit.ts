import * as core from '../../core';
import { GroupUsageLimit2, groupUsageLimit2 } from './GroupUsageLimit2';

export type WorkspaceGroupResponseModelGroupUsageLimit = number | GroupUsageLimit2;

export const workspaceGroupResponseModelGroupUsageLimit: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModelGroupUsageLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => groupUsageLimit2),
]);
export const workspaceGroupResponseModelGroupUsageLimitResponse =
  workspaceGroupResponseModelGroupUsageLimit;
export const workspaceGroupResponseModelGroupUsageLimitRequest =
  workspaceGroupResponseModelGroupUsageLimit;
