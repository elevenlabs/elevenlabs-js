import * as core from '../../core';
import {
  GroupDubbingConcurrencyLimit2,
  groupDubbingConcurrencyLimit2,
} from './GroupDubbingConcurrencyLimit2';

export type WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit =
  | number
  | GroupDubbingConcurrencyLimit2;

export const workspaceGroupResponseModelGroupDubbingConcurrencyLimit: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => groupDubbingConcurrencyLimit2),
]);
export const workspaceGroupResponseModelGroupDubbingConcurrencyLimitResponse =
  workspaceGroupResponseModelGroupDubbingConcurrencyLimit;
export const workspaceGroupResponseModelGroupDubbingConcurrencyLimitRequest =
  workspaceGroupResponseModelGroupDubbingConcurrencyLimit;
