import * as core from '../../core';
import { IssueCommentResponseModel, issueCommentResponseModel } from './IssueCommentResponseModel';
import { TurnCommentResponseModel, turnCommentResponseModel } from './TurnCommentResponseModel';
import { AgentIssueStatus, agentIssueStatus } from './AgentIssueStatus';
import { AgentIssuePriority, agentIssuePriority } from './AgentIssuePriority';
import {
  IssuePriorityChangeResponseModel,
  issuePriorityChangeResponseModel,
} from './IssuePriorityChangeResponseModel';
import {
  IssueStatusChangeResponseModel,
  issueStatusChangeResponseModel,
} from './IssueStatusChangeResponseModel';
import { AgentIssueSource, agentIssueSource } from './AgentIssueSource';
import {
  IssueSearchMatchResponseModel,
  issueSearchMatchResponseModel,
} from './IssueSearchMatchResponseModel';

export interface AgentIssueResponseModel {
  issueId: string;
  /** Deprecated: use `issue_id`. */
  agentqaTicketId: string;
  workspaceId: string;
  ownerUserId: string;
  agentId: string;
  needsClustering: boolean;
  /** One-line headline for the agent issue. None only on issues created before titles existed. */
  title?: string;
  /** Always null. Issue types are labels, written as `issue_type:<value>`. */
  issueType?: unknown;
  labels: string[];
  conversationIds: string[];
  firstSeenUnixSecs?: number;
  lastSeenUnixSecs?: number;
  qaComment?: string;
  /** Discussion of how to resolve the agent issue, oldest first. */
  comments: IssueCommentResponseModel[];
  /** Deprecated: use `comments`. */
  ticketComments: IssueCommentResponseModel[];
  turnComments: TurnCommentResponseModel[];
  status: AgentIssueStatus;
  priority?: AgentIssuePriority;
  priorityChanges: IssuePriorityChangeResponseModel[];
  statusChanges: IssueStatusChangeResponseModel[];
  /** The agent issue this one was merged into, set while its status is 'merged'. */
  mergedIntoIssueId?: string;
  /** Deprecated: use `merged_into_issue_id`. */
  mergedIntoTicketId?: string;
  source: AgentIssueSource;
  assigneeUserId?: string;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  /** Where the list's `search` query matched. Set only on searched lists. */
  searchMatch?: IssueSearchMatchResponseModel;
}
/**
 * zurg schema for the AgentIssueResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentIssueResponseModel: core.serialization.Schema<any, AgentIssueResponseModel> =
  core.serialization.object({
    issueId: core.serialization.property('issue_id', core.serialization.string()),
    agentqaTicketId: core.serialization.property('agentqa_ticket_id', core.serialization.string()),
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
    ownerUserId: core.serialization.property('owner_user_id', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    needsClustering: core.serialization.property('needs_clustering', core.serialization.boolean()),
    title: core.serialization.string().optional(),
    issueType: core.serialization.property('issue_type', core.serialization.unknown().optional()),
    labels: core.serialization.list(core.serialization.string()),
    conversationIds: core.serialization.property(
      'conversation_ids',
      core.serialization.list(core.serialization.string()),
    ),
    firstSeenUnixSecs: core.serialization.property(
      'first_seen_unix_secs',
      core.serialization.number().optional(),
    ),
    lastSeenUnixSecs: core.serialization.property(
      'last_seen_unix_secs',
      core.serialization.number().optional(),
    ),
    qaComment: core.serialization.property('qa_comment', core.serialization.string().optional()),
    comments: core.serialization.list(core.serialization.lazy(() => issueCommentResponseModel)),
    ticketComments: core.serialization.property(
      'ticket_comments',
      core.serialization.list(core.serialization.lazy(() => issueCommentResponseModel)),
    ),
    turnComments: core.serialization.property(
      'turn_comments',
      core.serialization.list(core.serialization.lazy(() => turnCommentResponseModel)),
    ),
    status: core.serialization.lazy(() => agentIssueStatus),
    priority: core.serialization.lazy(() => agentIssuePriority).optional(),
    priorityChanges: core.serialization.property(
      'priority_changes',
      core.serialization.list(core.serialization.lazy(() => issuePriorityChangeResponseModel)),
    ),
    statusChanges: core.serialization.property(
      'status_changes',
      core.serialization.list(core.serialization.lazy(() => issueStatusChangeResponseModel)),
    ),
    mergedIntoIssueId: core.serialization.property(
      'merged_into_issue_id',
      core.serialization.string().optional(),
    ),
    mergedIntoTicketId: core.serialization.property(
      'merged_into_ticket_id',
      core.serialization.string().optional(),
    ),
    source: core.serialization.lazy(() => agentIssueSource),
    assigneeUserId: core.serialization.property(
      'assignee_user_id',
      core.serialization.string().optional(),
    ),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
    searchMatch: core.serialization.property(
      'search_match',
      core.serialization.lazy(() => issueSearchMatchResponseModel).optional(),
    ),
  });
export const agentIssueResponseModelResponse = agentIssueResponseModel;
export const agentIssueResponseModelRequest = agentIssueResponseModel;
