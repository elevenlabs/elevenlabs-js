import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentIssueResponseModelRequest,
  agentIssueResponseModelResponse,
} from '../../api/types/AgentIssueResponseModel';
import type { AgentIssuePriority } from './AgentIssuePriority';
import type { AgentIssueSource } from './AgentIssueSource';
import type { AgentIssueStatus } from './AgentIssueStatus';
import type { IssueCommentResponseModel } from './IssueCommentResponseModel';
import type { IssuePriorityChangeResponseModel } from './IssuePriorityChangeResponseModel';
import type { IssueSearchMatchResponseModel } from './IssueSearchMatchResponseModel';
import type { IssueStatusChangeResponseModel } from './IssueStatusChangeResponseModel';
import type { TurnCommentResponseModel } from './TurnCommentResponseModel';

export const AgentIssueResponseModel: core.serialization.Schema<
  AgentIssueResponseModel.Raw,
  ElevenLabs.AgentIssueResponseModel
> = agentIssueResponseModelResponse;

export declare namespace AgentIssueResponseModel {
  export interface Raw {
    issue_id: string;
    agentqa_ticket_id: string;
    workspace_id: string;
    owner_user_id: string;
    agent_id: string;
    needs_clustering: boolean;
    title: string | null;
    issue_type?: unknown | null;
    labels: string[];
    conversation_ids: string[];
    first_seen_unix_secs: number | null;
    last_seen_unix_secs: number | null;
    qa_comment: string | null;
    comments: IssueCommentResponseModel.Raw[];
    ticket_comments: IssueCommentResponseModel.Raw[];
    turn_comments: TurnCommentResponseModel.Raw[];
    status: AgentIssueStatus.Raw;
    priority: AgentIssuePriority.Raw | null;
    priority_changes: IssuePriorityChangeResponseModel.Raw[];
    status_changes: IssueStatusChangeResponseModel.Raw[];
    merged_into_issue_id?: string | null;
    merged_into_ticket_id?: string | null;
    source: AgentIssueSource.Raw;
    assignee_user_id: string | null;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    search_match?: IssueSearchMatchResponseModel.Raw | null;
  }
}
