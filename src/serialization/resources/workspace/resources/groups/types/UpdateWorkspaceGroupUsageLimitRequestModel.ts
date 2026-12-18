import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateWorkspaceGroupUsageLimitRequestModelRequest,
  updateWorkspaceGroupUsageLimitRequestModelResponse,
} from '../../../../../../api/resources/workspace/resources/groups/types/UpdateWorkspaceGroupUsageLimitRequestModel';
import type { UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit } from './UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit';

export const UpdateWorkspaceGroupUsageLimitRequestModel: core.serialization.Schema<
  UpdateWorkspaceGroupUsageLimitRequestModel.Raw,
  ElevenLabs.workspace.groups.UpdateWorkspaceGroupUsageLimitRequestModel
> = updateWorkspaceGroupUsageLimitRequestModelResponse;

export declare namespace UpdateWorkspaceGroupUsageLimitRequestModel {
  export interface Raw {
    usage_limit: UpdateWorkspaceGroupUsageLimitRequestModelUsageLimit.Raw;
  }
}
