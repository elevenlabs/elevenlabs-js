import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelGroupMusicConcurrencyLimitRequest,
  workspaceGroupResponseModelGroupMusicConcurrencyLimitResponse,
} from '../../api/types/WorkspaceGroupResponseModelGroupMusicConcurrencyLimit';
import type { GroupMusicConcurrencyLimit2 } from './GroupMusicConcurrencyLimit2';

export const WorkspaceGroupResponseModelGroupMusicConcurrencyLimit: core.serialization.Schema<
  WorkspaceGroupResponseModelGroupMusicConcurrencyLimit.Raw,
  ElevenLabs.WorkspaceGroupResponseModelGroupMusicConcurrencyLimit
> = workspaceGroupResponseModelGroupMusicConcurrencyLimitResponse;

export declare namespace WorkspaceGroupResponseModelGroupMusicConcurrencyLimit {
  export type Raw = number | GroupMusicConcurrencyLimit2.Raw;
}
