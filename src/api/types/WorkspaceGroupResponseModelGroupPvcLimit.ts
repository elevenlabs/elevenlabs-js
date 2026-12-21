import * as core from '../../core';
import { GroupPvcLimit2, groupPvcLimit2 } from './GroupPvcLimit2';

export type WorkspaceGroupResponseModelGroupPvcLimit = number | GroupPvcLimit2;

export const workspaceGroupResponseModelGroupPvcLimit: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModelGroupPvcLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => groupPvcLimit2),
]);
export const workspaceGroupResponseModelGroupPvcLimitResponse =
  workspaceGroupResponseModelGroupPvcLimit;
export const workspaceGroupResponseModelGroupPvcLimitRequest =
  workspaceGroupResponseModelGroupPvcLimit;
