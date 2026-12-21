import * as core from '../../core';

export const AgentIssueSortBy = {
  CreatedAt: 'created_at',
  Priority: 'priority',
  LastReported: 'last_reported',
} as const;

export type AgentIssueSortBy = (typeof AgentIssueSortBy)[keyof typeof AgentIssueSortBy];

export const agentIssueSortBy: core.serialization.Schema<any, AgentIssueSortBy> =
  core.serialization.enum_(['created_at', 'priority', 'last_reported']);
