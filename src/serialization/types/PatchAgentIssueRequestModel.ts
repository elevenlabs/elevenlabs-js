import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  patchAgentIssueRequestModelRequest,
  patchAgentIssueRequestModelResponse,
} from '../../api/types/PatchAgentIssueRequestModel';
import type { AgentIssuePriority } from './AgentIssuePriority';
import type { AgentIssueStatus } from './AgentIssueStatus';

export const PatchAgentIssueRequestModel: core.serialization.Schema<
  PatchAgentIssueRequestModel.Raw,
  ElevenLabs.PatchAgentIssueRequestModel
> = patchAgentIssueRequestModelResponse;

export declare namespace PatchAgentIssueRequestModel {
  export interface Raw {
    title?: string | null;
    qa_comment?: string | null;
    status?: AgentIssueStatus.Raw | null;
    assignee_user_id?: string | null;
    priority?: AgentIssuePriority.Raw | null;
    labels?: string[] | null;
  }
}
