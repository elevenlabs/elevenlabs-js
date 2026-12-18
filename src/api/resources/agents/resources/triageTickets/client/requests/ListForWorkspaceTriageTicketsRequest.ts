import { AgentIssueStatus, agentIssueStatus } from '../../../../../../types/AgentIssueStatus';
import { AgentIssueSource, agentIssueSource } from '../../../../../../types/AgentIssueSource';
import { AgentIssuePriority, agentIssuePriority } from '../../../../../../types/AgentIssuePriority';
import { AgentIssueSortBy, agentIssueSortBy } from '../../../../../../types/AgentIssueSortBy';

export interface ListForWorkspaceTriageTicketsRequest {
  /** How many agent issues to return. Can not exceed 100. */
  pageSize?: number;
  /** Only issues for this agent. */
  agentId?: string;
  /** Filter agent issues by conversation id. */
  conversationId?: string;
  /** Filter agent issues by status. */
  status?: AgentIssueStatus;
  /** Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources. */
  sources?: AgentIssueSource | AgentIssueSource[];
  /** Filter agent issues by priority. Repeat the parameter to filter by multiple priorities. */
  priorities?: AgentIssuePriority | AgentIssuePriority[];
  /** Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created). */
  sortBy?: AgentIssueSortBy;
  /** Filter agent issues by creator. Use 'agent' for agent-raised issues. */
  ownerUserId?: string;
  /** Filter agent issues by assignee. Use 'unassigned' for issues with no assignee. */
  assigneeUserId?: string;
  /** Filter agent issues by an exact label. */
  label?: string;
  /** Filter agent issues merged into this issue. */
  mergedIntoIssueId?: string;
  /** Deprecated: use `merged_into_issue_id`. */
  mergedIntoTicketId?: string;
  /** Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments. */
  search?: string;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
