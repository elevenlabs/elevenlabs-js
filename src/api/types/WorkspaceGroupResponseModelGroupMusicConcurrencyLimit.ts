import * as core from '../../core';
import {
  GroupMusicConcurrencyLimit2,
  groupMusicConcurrencyLimit2,
} from './GroupMusicConcurrencyLimit2';

export type WorkspaceGroupResponseModelGroupMusicConcurrencyLimit =
  | number
  | GroupMusicConcurrencyLimit2;

export const workspaceGroupResponseModelGroupMusicConcurrencyLimit: core.serialization.Schema<
  any,
  WorkspaceGroupResponseModelGroupMusicConcurrencyLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => groupMusicConcurrencyLimit2),
]);
export const workspaceGroupResponseModelGroupMusicConcurrencyLimitResponse =
  workspaceGroupResponseModelGroupMusicConcurrencyLimit;
export const workspaceGroupResponseModelGroupMusicConcurrencyLimitRequest =
  workspaceGroupResponseModelGroupMusicConcurrencyLimit;
