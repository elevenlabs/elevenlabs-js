import * as core from '../../core';
import { GroupConcurrencyLimit2, groupConcurrencyLimit2 } from './GroupConcurrencyLimit2';

export type WorkspaceGroupResponseModelGroupConcurrencyLimit = number | GroupConcurrencyLimit2;

export const workspaceGroupResponseModelGroupConcurrencyLimit: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModelGroupConcurrencyLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => groupConcurrencyLimit2),
]);
export const workspaceGroupResponseModelGroupConcurrencyLimitResponse =
  workspaceGroupResponseModelGroupConcurrencyLimit;
export const workspaceGroupResponseModelGroupConcurrencyLimitRequest =
  workspaceGroupResponseModelGroupConcurrencyLimit;
