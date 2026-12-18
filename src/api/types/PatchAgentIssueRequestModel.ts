import * as core from '../../core';
import { AgentIssueStatus, agentIssueStatus } from './AgentIssueStatus';
import { AgentIssuePriority, agentIssuePriority } from './AgentIssuePriority';

export interface PatchAgentIssueRequestModel {
  /** If provided, updates the agent issue's title. Omit to leave unchanged. */
  title?: string;
  /** If provided, updates the agent issue's description. Omit to leave unchanged. */
  qaComment?: string;
  /** If provided, updates the agent issue's status. Omit to leave unchanged. */
  status?: AgentIssueStatus;
  /** If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged. */
  assigneeUserId?: string;
  /** If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged. */
  priority?: AgentIssuePriority;
}
/**
 * zurg schema for the PatchAgentIssueRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchAgentIssueRequestModel: core.serialization.Schema<
  any,
  PatchAgentIssueRequestModel
> = core.serialization.object({
  title: core.serialization.string().optional(),
  qaComment: core.serialization.property('qa_comment', core.serialization.string().optional()),
  status: core.serialization.lazy(() => agentIssueStatus).optional(),
  assigneeUserId: core.serialization.property(
    'assignee_user_id',
    core.serialization.string().optional(),
  ),
  priority: core.serialization.lazy(() => agentIssuePriority).optional(),
});
export const patchAgentIssueRequestModelResponse = patchAgentIssueRequestModel;
export const patchAgentIssueRequestModelRequest = patchAgentIssueRequestModel;
