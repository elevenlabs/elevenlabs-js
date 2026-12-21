import * as core from '../../core';

export const AgentIssueStatus = {
  Open: 'open',
  InProgress: 'in_progress',
  Resolved: 'resolved',
  Cancelled: 'cancelled',
  Merged: 'merged',
} as const;

export type AgentIssueStatus = (typeof AgentIssueStatus)[keyof typeof AgentIssueStatus];

export const agentIssueStatus: core.serialization.Schema<any, AgentIssueStatus> =
  core.serialization.enum_(['open', 'in_progress', 'resolved', 'cancelled', 'merged']);
