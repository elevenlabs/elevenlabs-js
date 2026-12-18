import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateWorkspaceGroupUsageLimitRequestModelUsageLimitRequest,
  updateWorkspaceGroupUsageLimitRequestModelUsageLimitResponse,
} from '../../../../../../api/resources/workspace/resources/groups/types/UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit';
import type { UsageLimit2 } from './UsageLimit2';

export const UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit: core.serialization.Schema<
  UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit.Raw,
  ElevenLabs.workspace.groups.UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit
> = updateWorkspaceGroupUsageLimitRequestModelUsageLimitResponse;

export declare namespace UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit {
  export type Raw = number | UsageLimit2.Raw;
}
