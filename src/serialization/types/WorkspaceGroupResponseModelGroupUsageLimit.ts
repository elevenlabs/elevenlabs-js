import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelGroupUsageLimitRequest,
  workspaceGroupResponseModelGroupUsageLimitResponse,
} from '../../api/types/WorkspaceGroupResponseModelGroupUsageLimit';
import type { GroupUsageLimit2 } from './GroupUsageLimit2';

export const WorkspaceGroupResponseModelGroupUsageLimit: core.serialization.Schema<
  WorkspaceGroupResponseModelGroupUsageLimit.Raw,
  ElevenLabs.WorkspaceGroupResponseModelGroupUsageLimit
> = workspaceGroupResponseModelGroupUsageLimitResponse;

export declare namespace WorkspaceGroupResponseModelGroupUsageLimit {
  export type Raw = number | GroupUsageLimit2.Raw;
}
