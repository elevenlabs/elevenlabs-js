import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelGroupConcurrencyLimitRequest,
  workspaceGroupResponseModelGroupConcurrencyLimitResponse,
} from '../../api/types/WorkspaceGroupResponseModelGroupConcurrencyLimit';
import type { GroupConcurrencyLimit2 } from './GroupConcurrencyLimit2';

export const WorkspaceGroupResponseModelGroupConcurrencyLimit: core.serialization.Schema<
  WorkspaceGroupResponseModelGroupConcurrencyLimit.Raw,
  ElevenLabs.WorkspaceGroupResponseModelGroupConcurrencyLimit
> = workspaceGroupResponseModelGroupConcurrencyLimitResponse;

export declare namespace WorkspaceGroupResponseModelGroupConcurrencyLimit {
  export type Raw = number | GroupConcurrencyLimit2.Raw;
}
